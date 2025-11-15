


$(document).ready(function() {
  
  const modal = $('#combo-modal');
  const modalBody = $('#modal-body');
  
 
  $('.view-details-btn').on('click', function(e) {
    e.stopPropagation();
    
 
    const $card = $(this).closest('.combo-item');
    const $details = $card.find('.combo-details');
    const title = $card.find('h3').text();
    const description = $details.find('p').text();
    
 
    const $oferta = $details.find('.combo-oferta');
    const precioOriginal = $oferta.data('precio-original');
    const precioOferta = $oferta.data('precio-oferta');
    const descuento = $oferta.data('descuento');
    

    let itemsHTML = '';
    $details.find('li').each(function() {
      itemsHTML += '<li>' + $(this).text() + '</li>';
    });
    
   
    let ofertaHTML = '';
    if ($oferta.length > 0) {
      ofertaHTML = 
        '<div class="modal-oferta">' +
        '<div class="precios-container">' +
        '<span class="precio-original-modal">$' + precioOriginal.toLocaleString('es-AR') + '</span>' +
        '<span class="precio-oferta-modal">$' + precioOferta.toLocaleString('es-AR') + '</span>' +
        '</div>' +
        '<span class="descuento-badge-modal">' + descuento + '% OFF</span>' +
        '<p class="ahorro-texto">Ahorrás $' + (precioOriginal - precioOferta).toLocaleString('es-AR') + '</p>' +
        '</div>';
    }
    
   
    modalBody.html(
      '<h4>' + title + '</h4>' +
      '<p>' + description + '</p>' +
      '<ul>' + itemsHTML + '</ul>' +
      ofertaHTML
    );
    
  
    modal.addClass('show');
    $('body').css('overflow', 'hidden');
  });
  
 
  function closeModalFunction() {
    modal.removeClass('show');
    $('body').css('overflow', 'auto');
  }
  
 
  $('.close-modal').on('click', closeModalFunction);
  
  modal.on('click', function(e) {
    if (e.target === this) {
      closeModalFunction();
    }
  });
  

  $(document).on('keydown', function(e) {
    if (e.key === 'Escape' && modal.hasClass('show')) {
      closeModalFunction();
    }
  });
  

  $('.combo-item').hover(
    function() {
      $(this).find('.product-image').css('transform', 'scale(1.05)');
    },
    function() {
      $(this).find('.product-image').css('transform', 'scale(1)');
    }
  );
  
  console.log('✅ JavaScript y jQuery de Combos Mileni cargados correctamente');
  console.log('📊 jQuery versión: ' + $.fn.jquery);
});

