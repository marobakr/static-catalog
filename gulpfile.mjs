import { parseArgs } from 'node:util';
import { src, dest, watch, series, parallel, lastRun } from 'gulp';
import browserSync from 'browser-sync';
import { deleteAsync } from 'del';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import gulpSass from 'gulp-sass';
import * as sassCompiler from 'sass-embedded';
import babel from 'gulp-babel';
import eslint from 'gulp-eslint-new';
import fileInclude from 'gulp-file-include';
import gulpIf from 'gulp-if';
import htmlmin from 'gulp-html-minifier-terser';
import plumber from 'gulp-plumber';
import postcss from 'gulp-postcss';
import size from 'gulp-size';
import terser from 'gulp-terser';
import useref from 'gulp-useref';

const sass = gulpSass(sassCompiler);
const server = browserSync.create();

// `strict: false` so gulp's own task names and flags are ignored here.
const { values: cliArgs } = parseArgs({
    args: process.argv.slice(2),
    options: { port: { type: 'string' } },
    strict: false,
    allowPositionals: true
});

const port = Number(cliArgs.port) || 9000;

const isProd = process.env.NODE_ENV === 'production';
const isTest = process.env.NODE_ENV === 'test';
const isDev = !isProd && !isTest;

// Gulp 5 has built-in sourcemap support, so gulp-sourcemaps is no longer needed.
const srcMaps = isProd ? false : true;
const destMaps = isProd ? false : './map';

// The bundled SCSS still uses the legacy `@import` syntax, so the related
// Dart Sass deprecation warnings are silenced until it is migrated to `@use`.
const sassOptions = {
    style: 'expanded',
    loadPaths: ['.', 'node_modules'],
    quietDeps: true,
    silenceDeprecations: [
        'import',
        'global-builtin',
        'color-functions',
        'slash-div',
        'abs-percent'
    ]
};

function styles() {
    return src('app/styles/*.scss', { sourcemaps: srcMaps })
        .pipe(plumber())
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(postcss([autoprefixer()]))
        .pipe(dest('.tmp/styles', { sourcemaps: destMaps }))
        .pipe(server.stream());
}

function scripts() {
    return src('app/scripts/**/*.js', { sourcemaps: srcMaps })
        .pipe(plumber())
        .pipe(babel())
        .pipe(dest('.tmp/scripts', { sourcemaps: destMaps }))
        .pipe(server.stream());
}

const lintBase = files =>
    src(files)
        .pipe(eslint({ fix: true }))
        .pipe(server.stream({ once: true }))
        .pipe(eslint.format())
        .pipe(gulpIf(!server.active, eslint.failAfterError()));

function lint() {
    return lintBase([
        'app/scripts/**/*.js',
        '!app/scripts/vendors/**'
    ]).pipe(dest('app/scripts'));
}

function lintTest() {
    return lintBase('test/spec/**/*.js').pipe(dest('test/spec'));
}

function htmlInclude() {
    return src('app/*.html')
        .pipe(plumber())
        .pipe(fileInclude({ prefix: '@@', basepath: 'app' }))
        .pipe(dest('.tmp'));
}

function html() {
    return (
        src('.tmp/*.html')
        .pipe(useref({ searchPath: ['.tmp', 'app', '.'] }))

        // For unminify JS, comment next pipe.
        .pipe(gulpIf(/\.js$/, terser({ compress: { drop_console: true } })))

        // For unminify CSS, comment next pipe.
        .pipe(gulpIf(/\.css$/, postcss([cssnano({ autoprefixer: false })])))

        .pipe(
            gulpIf(
                /\.html$/,
                htmlmin({
                    collapseWhitespace: true,
                    minifyCSS: true,
                    minifyJS: { compress: { drop_console: true } },
                    processConditionalComments: true,
                    removeComments: true,
                    removeEmptyAttributes: true,
                    removeScriptTypeAttributes: true,
                    removeStyleLinkTypeAttributes: true
                })
            )
        )
        .pipe(dest('dist'))
    );
}

function images() {
    return src('app/images/**/*', {
        since: lastRun(images),
        encoding: false
    }).pipe(dest('dist/images'));
}

function svgs() {
    return src('app/svgs/**/*', { encoding: false }).pipe(dest('dist/svgs'));
}

// Dev serves fonts from .tmp; the production build needs them inside dist.
function fonts() {
    return src('app/fonts/**/*.{eot,svg,ttf,otf,woff,woff2}', {
        encoding: false
    }).pipe(gulpIf(isProd, dest('dist/fonts'), dest('.tmp/fonts')));
}

function extras() {
    return src(['app/*.*', '!app/*.html'], {
        dot: true,
        encoding: false
    }).pipe(dest('dist'));
}

function clean() {
    return deleteAsync(['.tmp', 'dist']);
}

function measureSize() {
    return src('dist/**/*', { encoding: false }).pipe(
        size({ title: 'build', gzip: true })
    );
}

const build = series(
    clean,
    parallel(
        lint,
        series(parallel(styles, scripts), htmlInclude, html),
        images,
        svgs,
        fonts,
        extras
    ),
    measureSize
);

function reload(done) {
    server.reload();
    done();
}

function startAppServer() {
    server.init({
        notify: false,
        port,
        server: {
            baseDir: ['.tmp', 'app'],
            routes: {
                '/node_modules': 'node_modules'
            }
        }
    });

    watch(['app/*.html', 'app/partials/**/*.html'], series(htmlInclude, reload));

    watch(['app/images/**/*', '.tmp/fonts/**/*']).on('change', server.reload);

    watch('app/styles/**/**/*.scss', styles);
    watch('app/scripts/**/**/*.js', scripts);
    watch('app/fonts/**/**/*', fonts);
}

function startTestServer() {
    server.init({
        notify: false,
        port,
        ui: false,
        server: {
            baseDir: 'test',
            routes: {
                '/scripts': '.tmp/scripts',
                '/node_modules': 'node_modules'
            }
        }
    });

    watch('app/scripts/**/**/*.js', scripts);
    watch(['test/spec/**/*.js', 'test/index.html']).on('change', server.reload);
    watch('test/spec/**/*.js', lintTest);
}

function startDistServer() {
    server.init({
        notify: false,
        port,
        server: {
            baseDir: 'dist',
            routes: {
                '/node_modules': 'node_modules'
            }
        }
    });
}

let serve;
if (isDev) {
    serve = series(
        clean,
        parallel(styles, scripts, fonts, htmlInclude),
        startAppServer
    );
} else if (isTest) {
    serve = series(clean, scripts, startTestServer);
} else if (isProd) {
    serve = series(build, startDistServer);
}

export { serve, build, htmlInclude, images, svgs, fonts, lint, lintTest };
export default build;
