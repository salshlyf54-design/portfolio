// تفعيل السلايدر يدوياً إذا لم يعمل تلقائياً
window.addEventListener('DOMContentLoaded', function() {
  var slider = document.getElementById('productSlider');
  if (slider && typeof bootstrap !== 'undefined') {
    var carousel = bootstrap.Carousel.getOrCreateInstance(slider, {interval: 3000, ride: 'carousel'});
  }
});
