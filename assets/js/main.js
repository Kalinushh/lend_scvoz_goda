$(function () {
  /* 1) СПИСОК КРАСОК */
  var $btn = $('#kitPaintsBtn');
  var $panel = $('#kitPaintsPanel');

  if ($btn.length && $panel.length) {
    function setPaints(open) {
      $panel.prop('hidden', !open);
      $btn.attr('aria-expanded', open ? 'true' : 'false');
    }

    $btn.on('click', function (e) {
      e.preventDefault();
      setPaints($panel.prop('hidden'));
    });

    $(document).on('click', function (e) {
      if ($panel.prop('hidden')) return;
      if ($(e.target).closest('#kitPaintsBtn, #kitPaintsPanel').length) return;
      setPaints(false);
    });

    $(document).on('keydown', function (e) {
      if (e.key !== 'Escape' || $panel.prop('hidden')) return;
      setPaints(false);
      $btn.trigger('focus');
    });
  }

  /* 2) ВАЛЮТА В ТАРИФАХ: 1$ = 70₽ */
  var RATE = 70;

  function numFromText(s) {
    return +(String(s || '').replace(/[^\d]/g, '')) || 0;
  }

  function getRub($el) {
    var rub = +($el.data('rub')) || 0;
    if (!rub) rub = numFromText($el.text());
    $el.data('rub', rub);
    return rub;
  }

  function renderCard($card, cur) {
    var $new = $card.find('.pricing-price__new').first();
    var $old = $card.find('.pricing-price__old del').first();

    if ($new.length) {
      var rubNew = getRub($new);
      $new.html((cur === 'usd' ? Math.round(rubNew / RATE) + ' $' : rubNew + ' ₽'));
    }
    if ($old.length) {
      var rubOld = getRub($old);
      $old.html((cur === 'usd' ? Math.round(rubOld / RATE) + ' $' : rubOld + ' ₽'));
    }
  }


  $('.pricing-card').each(function () {
    var $card = $(this);
    getRub($card.find('.pricing-price__new').first());
    getRub($card.find('.pricing-price__old del').first());
    renderCard($card, 'rub');
  });

  $(document).on('click', '.pricing-currency__btn', function (e) {
    e.preventDefault();

    var $btn = $(this);
    var cur = $btn.data('currency');
    if (cur !== 'rub' && cur !== 'usd') return;


    $('.pricing-card').each(function () {
      var $card = $(this);
      var $wrap = $card.find('.pricing-currency').first();

      $wrap.find('.pricing-currency__btn')
        .removeClass('is-active active')
        .attr('aria-pressed', 'false');

      $wrap.find('.pricing-currency__btn[data-currency="' + cur + '"]')
        .addClass('is-active active')
        .attr('aria-pressed', 'true');

      renderCard($card, cur);
    });
  });

  /* 3) FAQ АККОРДЕОН */
  function closeItem($item) {
    $item.removeClass('is-open')
      .find('.qa-btn').attr('aria-expanded', 'false');
    $item.find('.qa-panel').stop(true, true).slideUp(250, function () {
      $(this).attr('hidden', true);
    });
  }

  function openItem($item) {
    $item.addClass('is-open')
      .find('.qa-btn').attr('aria-expanded', 'true');
    $item.find('.qa-panel')
      .removeAttr('hidden')
      .stop(true, true)
      .hide()
      .slideDown(250);
  }

  $('.qa-item').each(function () {
    var $item = $(this);
    var expanded = $item.find('.qa-btn').attr('aria-expanded') === 'true';
    if (expanded) openItem($item);
    else closeItem($item);
  });

  $(document).on('click', '.qa-btn', function () {
    var $item = $(this).closest('.qa-item');
    var isOpen = $item.hasClass('is-open');

    isOpen ? closeItem($item) : openItem($item);
  });

  $(document).on('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $('.qa-item.is-open').each(function () { closeItem($(this)); });
  });

  /* 4) ATTENTION*/
  var pulseTimer = null;
  function pulseMessengers() {
    var $icons = $('header a[aria-label="Telegram"], header a[aria-label="WhatsApp"]');
    if (!$icons.length) return;

    $icons.removeClass('messenger-pulse');

    $icons.each(function () { void this.offsetWidth; });
    $icons.addClass('messenger-pulse');

    if (pulseTimer) clearTimeout(pulseTimer);
    pulseTimer = setTimeout(function () {
      $icons.removeClass('messenger-pulse');
    }, 2500);
  }


  $(document).on('click', 'a.nav-link[href="#tariffs"]', function () {
    pulseMessengers();
  });


  $(document).on('click', '.pricing-cta', function (e) {
    e.preventDefault();
    pulseMessengers();
  });
});

