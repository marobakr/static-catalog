   const vfFoundationGalleryImages = document.getElementsByClassName('vf-foundation-gallery-item')
    const vfFoundationGalleryTotalImages = vfFoundationGalleryImages.length
    const vfFoundationGalleryImagesPerLoad = parseInt(gallery.getAttribute('data-images-per-load'), 10);
    let vfFoundationGalleryCurrentIndex = 0;
    const vfFoundationGalleryShowMoreBtn = document.getElementById('vfFoundationGalleryShowMoreBtn');

    function vfFoundationGalleryLoadMoreImages() {
      let shown = 0;
      for (let i = vfFoundationGalleryCurrentIndex; i < vfFoundationGalleryTotalImages && shown < vfFoundationGalleryImagesPerLoad; i++) {
        vfFoundationGalleryImages[i].classList.remove('d-none');
        shown++;
        vfFoundationGalleryCurrentIndex++;
      }
      if (vfFoundationGalleryCurrentIndex >= vfFoundationGalleryTotalImages) {
        vfFoundationGalleryShowMoreBtn.style.display = 'none';
      }
    }

    vfFoundationGalleryLoadMoreImages();
    vfFoundationGalleryShowMoreBtn.addEventListener('click', vfFoundationGalleryLoadMoreImages);
