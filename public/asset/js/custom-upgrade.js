/*  ============================================
    OGANI UI/UX PROFESSIONAL UPGRADE - JS
    ============================================ */
'use strict';
(function($){

  // --- Dark Mode Toggle (#2) ---
  function initDarkMode(){
    var saved = localStorage.getItem('ogani-theme');
    if(saved === 'dark') $('html').attr('data-theme','dark');
    $(document).on('click','.dark-mode-toggle',function(){
      var current = $('html').attr('data-theme');
      if(current === 'dark'){
        $('html').removeAttr('data-theme');
        localStorage.setItem('ogani-theme','light');
        $(this).html('<i class="fa fa-moon-o"></i>');
      } else {
        $('html').attr('data-theme','dark');
        localStorage.setItem('ogani-theme','dark');
        $(this).html('<i class="fa fa-sun-o"></i>');
      }
    });
  }

  // --- Live Search (#5) ---
  function initLiveSearch(){
    var products = [
      {name:'Crab Pool Security',price:'$30.00',img:'img/featured/feature-1.jpg'},
      {name:'Fresh Oranges Pack',price:'$25.00',img:'img/featured/feature-2.jpg'},
      {name:'Organic Vegetables',price:'$18.00',img:'img/featured/feature-3.jpg'},
      {name:'Mixed Fruit Basket',price:'$35.00',img:'img/featured/feature-4.jpg'},
      {name:'Fresh Meat Pack',price:'$45.00',img:'img/featured/feature-5.jpg'},
      {name:'Dried Fruit Mix',price:'$22.00',img:'img/featured/feature-6.jpg'},
      {name:'Vegetable Package',price:'$50.00',img:'img/featured/feature-7.jpg'},
      {name:'Ocean Fresh Fish',price:'$40.00',img:'img/featured/feature-8.jpg'},
      {name:'Fresh Bananas',price:'$12.00',img:'img/latest-product/lp-1.jpg'},
      {name:'Organic Berries',price:'$28.00',img:'img/latest-product/lp-2.jpg'},
      {name:'Butter & Eggs Pack',price:'$15.00',img:'img/latest-product/lp-3.jpg'},
      {name:'Fresh Onion Bundle',price:'$8.00',img:'img/categories/cat-1.jpg'}
    ];
    var $form = $('.hero__search__form');
    if(!$form.length) return;
    $form.css('position','relative');
    $form.append('<div class="live-search-results"></div>');
    var $results = $form.find('.live-search-results');
    $form.find('input').on('input',function(){
      var q = $(this).val().toLowerCase().trim();
      if(q.length < 2){ $results.removeClass('active').empty(); return; }
      var html = '';
      var matches = products.filter(function(p){ return p.name.toLowerCase().indexOf(q) > -1; });
      if(matches.length){
        matches.forEach(function(p){
          html += '<div class="search-result-item"><img src="'+p.img+'" alt=""><div class="sr-info"><h6>'+p.name+'</h6><span>'+p.price+'</span></div></div>';
        });
      } else {
        html = '<div style="padding:20px;text-align:center;color:#999;">No products found</div>';
      }
      $results.html(html).addClass('active');
    });
    $(document).on('click',function(e){
      if(!$(e.target).closest('.hero__search__form').length) $results.removeClass('active');
    });
    $results.on('click','.search-result-item',function(){
      window.location.href = 'shop-details.html';
    });
  }

  // --- Deal Countdown Timer (#7) ---
  function initCountdown(){
    var $el = $('#deal-countdown');
    if(!$el.length) return;
    var end = new Date();
    end.setHours(end.getHours() + 47);
    end.setMinutes(end.getMinutes() + 33);
    function update(){
      var now = new Date(), diff = end - now;
      if(diff <= 0) return;
      var d = Math.floor(diff/86400000);
      var h = Math.floor((diff%86400000)/3600000);
      var m = Math.floor((diff%3600000)/60000);
      var s = Math.floor((diff%60000)/1000);
      $el.find('.days').text(d < 10 ? '0'+d : d);
      $el.find('.hours').text(h < 10 ? '0'+h : h);
      $el.find('.mins').text(m < 10 ? '0'+m : m);
      $el.find('.secs').text(s < 10 ? '0'+s : s);
    }
    update();
    setInterval(update, 1000);
  }

  // --- Quick View Modal (#10) ---
  function initQuickView(){
    $(document).on('click','.quick-view-btn',function(e){
      e.preventDefault();
      var $item = $(this).closest('.featured__item, .product__item');
      var img = $item.find('.set-bg').css('background-image');
      img = img ? img.replace(/url\(["']?/,'').replace(/["']?\)/,'') : 'img/featured/feature-1.jpg';
      var name = $item.find('h6 a, h6').first().text() || 'Product Name';
      var price = $item.find('h5').first().text() || '$30.00';
      var $modal = $('.quick-view-overlay');
      $modal.find('.qv-image img').attr('src', img);
      $modal.find('.qv-details h3').text(name);
      $modal.find('.qv-price').text(price);
      $modal.addClass('active');
      $('body').css('overflow','hidden');
    });
    $(document).on('click','.quick-view-close, .quick-view-overlay',function(e){
      if(e.target === this){
        $('.quick-view-overlay').removeClass('active');
        $('body').css('overflow','');
      }
    });
  }

  // --- Back to Top (#12) ---
  function initBackToTop(){
    var $btn = $('.back-to-top');
    $(window).on('scroll',function(){
      if($(this).scrollTop() > 400) $btn.addClass('visible');
      else $btn.removeClass('visible');
    });
    $btn.on('click',function(){
      $('html,body').animate({scrollTop:0},600);
    });
  }

  // --- Toast Notifications (#20) ---
  window.showToast = function(msg, type){
    type = type || 'success';
    var icons = {success:'fa-check-circle',error:'fa-times-circle',info:'fa-info-circle'};
    var $toast = $('<div class="toast '+type+'"><i class="fa '+icons[type]+'"></i><span>'+msg+'</span></div>');
    $('.toast-container').append($toast);
    setTimeout(function(){ $toast.remove(); }, 3200);
  };

  // Add to cart / wishlist toast triggers
  function initToastTriggers(){
    $(document).on('click','.featured__item__pic__hover li:last-child a, .product__item__pic__hover li:last-child a',function(e){
      e.preventDefault();
      showToast('Added to Cart ✓','success');
    });
    $(document).on('click','.featured__item__pic__hover li:first-child a, .product__item__pic__hover li:first-child a',function(e){
      e.preventDefault();
      showToast('Added to Wishlist ❤️','info');
    });
  }

  // --- Newsletter Popup (#17) ---
  function initNewsletterPopup(){
    if(sessionStorage.getItem('ogani-popup-closed')) return;
    setTimeout(function(){
      $('.newsletter-popup-overlay').addClass('active');
    }, 5000);
    $(document).on('click','.popup-close, .no-thanks',function(){
      $('.newsletter-popup-overlay').removeClass('active');
      sessionStorage.setItem('ogani-popup-closed','1');
    });
    $(document).on('click','.newsletter-popup-overlay',function(e){
      if(e.target === this){
        $(this).removeClass('active');
        sessionStorage.setItem('ogani-popup-closed','1');
      }
    });
    $(document).on('click','.newsletter-popup .site-btn',function(e){
      e.preventDefault();
      var email = $('.newsletter-popup input').val();
      if(email){
        showToast('Subscribed Successfully! 🎉','success');
        $('.newsletter-popup-overlay').removeClass('active');
        sessionStorage.setItem('ogani-popup-closed','1');
      }
    });
  }

  // --- Counter Animation (#18) ---
  function initCounterAnimation(){
    var animated = false;
    function animateCounters(){
      $('.counter-box .count').each(function(){
        var $this = $(this), target = parseInt($this.data('count'));
        $({val:0}).animate({val:target},{
          duration: 2000, easing:'swing',
          step: function(){ $this.text(Math.ceil(this.val)+'+'); }
        });
      });
    }
    $(window).on('scroll',function(){
      var $section = $('.about-story');
      if(!$section.length || animated) return;
      var top = $section.offset().top - $(window).height() + 100;
      if($(window).scrollTop() > top){
        animated = true;
        animateCounters();
      }
    });
  }

  // --- Lazy Loading (#16) ---
  function initLazyLoad(){
    $('img[loading="lazy"]').each(function(){
      if(this.complete) $(this).addClass('loaded');
      else $(this).on('load',function(){ $(this).addClass('loaded'); });
    });
  }

  // --- AOS Init (#11) ---
  function initAOS(){
    if(typeof AOS !== 'undefined') AOS.init({duration:800, once:true, offset:100});
  }

  // --- Add Quick View Button to Product Cards (#10) ---
  function addQuickViewButtons(){
    $('.featured__item__pic__hover, .product__item__pic__hover').each(function(){
      if(!$(this).find('.quick-view-btn').length){
        $(this).find('li:eq(1)').after('<li><a href="#" class="quick-view-btn" title="Quick View"><i class="fa fa-eye"></i></a></li>');
      }
    });
  }

  // --- Add Product Badges (#6) ---
  function addProductBadges(){
    var badges = ['new','sale','hot','','new','sale','','hot'];
    var badgeLabels = {new:'New',sale:'-20%',hot:'Hot'};
    $('.featured__item__pic .set-bg, .featured__item__pic[class*="set-bg"]').each(function(i){
      var type = badges[i % badges.length];
      if(type && !$(this).find('.product-badge').length){
        $(this).css('position','relative');
        $(this).prepend('<span class="product-badge '+type+'">'+badgeLabels[type]+'</span>');
      }
    });
    // Add rating & old price
    $('.featured__item__text').each(function(i){
      if(!$(this).find('.product-rating').length){
        var $h6 = $(this).find('h6');
        $h6.before('<div class="product-rating"><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star-half-o"></i></div>');
      }
      if(!$(this).find('.old-price').length && i % 3 === 0){
        var $h5 = $(this).find('h5');
        var price = $h5.text();
        $h5.html('<span class="old-price">$45.00</span> '+price);
      }
    });
  }

  // --- INIT ALL ---
  $(document).ready(function(){
    initDarkMode();
    initLiveSearch();
    initCountdown();
    initQuickView();
    initBackToTop();
    initToastTriggers();
    initNewsletterPopup();
    initCounterAnimation();
    initLazyLoad();
    addQuickViewButtons();
    addProductBadges();
  });
  $(window).on('load',function(){ initAOS(); });

})(jQuery);
