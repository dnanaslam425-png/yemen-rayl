/* =========================================================================
   الرواد لمواد البناء والصناعات البلاستيكية
   ملف التفاعل الرئيسي - script.js
   ========================================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =======================================================================
     1. بيانات شبكة الوكلاء حسب المحافظة
     ======================================================================= */
  var governorates = [
    {
      id: 'sanaa',
      name: 'صنعاء',
      isHQ: true,
      agentName: 'المركز الرئيسي - شركة الرواد',
      phone: '+967777000001',
      phoneDisplay: '777 000 001 967+',
      address: 'صنعاء - شارع الستين، بالقرب من المنطقة الصناعية',
      areas: 'يغطي مدينة صنعاء وضواحيها وكافة مديريات أمانة العاصمة ومحافظة صنعاء',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'aden',
      name: 'عدن',
      isHQ: false,
      agentName: 'مؤسسة الخليج التجارية',
      phone: '+967777000002',
      phoneDisplay: '777 000 002 967+',
      address: 'عدن - كريتر، شارع الملكة أروى',
      areas: 'يغطي مدينة عدن وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'taiz',
      name: 'تعز',
      isHQ: false,
      agentName: 'مؤسسة النور للمواد التجارية',
      phone: '+967777000003',
      phoneDisplay: '777 000 003 967+',
      address: 'تعز - شارع جمال، قرب الميدان الرياضي',
      areas: 'يغطي مدينة تعز وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'hodeidah',
      name: 'الحديدة',
      isHQ: false,
      agentName: 'مؤسسة ساحل تهامة',
      phone: '+967777000004',
      phoneDisplay: '777 000 004 967+',
      address: 'الحديدة - شارع صنعاء، قرب الميناء',
      areas: 'يغطي مدينة الحديدة وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'ibb',
      name: 'إب',
      isHQ: false,
      agentName: 'مؤسسة الخضراء التجارية',
      phone: '+967777000005',
      phoneDisplay: '777 000 005 967+',
      address: 'إب - شارع المطار',
      areas: 'يغطي مدينة إب وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'dhamar',
      name: 'ذمار',
      isHQ: false,
      agentName: 'مؤسسة ذمار للمواد والبلاستيك',
      phone: '+967777000006',
      phoneDisplay: '777 000 006 967+',
      address: 'ذمار - الشارع العام، مدخل المدينة',
      areas: 'يغطي مدينة ذمار وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'hadramout',
      name: 'حضرموت',
      isHQ: false,
      agentName: 'مؤسسة الوادي التجارية',
      phone: '+967777000007',
      phoneDisplay: '777 000 007 967+',
      address: 'المكلا - الشارع الساحلي',
      areas: 'يغطي المكلا وسيئون وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'hajjah',
      name: 'حجة',
      isHQ: false,
      agentName: 'مؤسسة حجة للمواد التجارية',
      phone: '+967777000008',
      phoneDisplay: '777 000 008 967+',
      address: 'حجة - الشارع العام',
      areas: 'يغطي مدينة حجة وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'saada',
      name: 'صعدة',
      isHQ: false,
      agentName: 'مؤسسة صعدة التجارية',
      phone: '+967777000009',
      phoneDisplay: '777 000 009 967+',
      address: 'صعدة - الشارع العام',
      areas: 'يغطي مدينة صعدة وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'marib',
      name: 'مأرب',
      isHQ: false,
      agentName: 'مؤسسة مأرب للمواد والبلاستيك',
      phone: '+967777000010',
      phoneDisplay: '777 000 010 967+',
      address: 'مأرب - الشارع العام',
      areas: 'يغطي مدينة مأرب وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'bayda',
      name: 'البيضاء',
      isHQ: false,
      agentName: 'مؤسسة البيضاء التجارية',
      phone: '+967777000011',
      phoneDisplay: '777 000 011 967+',
      address: 'البيضاء - الشارع العام',
      areas: 'يغطي مدينة البيضاء وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'amran',
      name: 'عمران',
      isHQ: false,
      agentName: 'مؤسسة عمران للمواد التجارية',
      phone: '+967777000012',
      phoneDisplay: '777 000 012 967+',
      address: 'عمران - الشارع العام',
      areas: 'يغطي مدينة عمران وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'dhalee',
      name: 'الضالع',
      isHQ: false,
      agentName: 'مؤسسة الضالع التجارية',
      phone: '+967777000013',
      phoneDisplay: '777 000 013 967+',
      address: 'الضالع - الشارع العام',
      areas: 'يغطي مدينة الضالع وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'lahj',
      name: 'لحج',
      isHQ: false,
      agentName: 'مؤسسة لحج للمواد التجارية',
      phone: '+967777000014',
      phoneDisplay: '777 000 014 967+',
      address: 'الحوطة - الشارع العام',
      areas: 'يغطي مدينة الحوطة وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'abyan',
      name: 'أبين',
      isHQ: false,
      agentName: 'مؤسسة أبين التجارية',
      phone: '+967777000015',
      phoneDisplay: '777 000 015 967+',
      address: 'زنجبار - الشارع العام',
      areas: 'يغطي مدينة زنجبار وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'shabwah',
      name: 'شبوة',
      isHQ: false,
      agentName: 'مؤسسة شبوة للمواد والبلاستيك',
      phone: '+967777000016',
      phoneDisplay: '777 000 016 967+',
      address: 'عتق - الشارع العام',
      areas: 'يغطي مدينة عتق وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'mahra',
      name: 'المهرة',
      isHQ: false,
      agentName: 'مؤسسة المهرة التجارية',
      phone: '+967777000017',
      phoneDisplay: '777 000 017 967+',
      address: 'الغيضة - الشارع العام',
      areas: 'يغطي مدينة الغيضة وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'jawf',
      name: 'الجوف',
      isHQ: false,
      agentName: 'مؤسسة الجوف التجارية',
      phone: '+967777000018',
      phoneDisplay: '777 000 018 967+',
      address: 'الحزم - الشارع العام',
      areas: 'يغطي مدينة الحزم وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'raymah',
      name: 'ريمة',
      isHQ: false,
      agentName: 'مؤسسة ريمة التجارية',
      phone: '+967777000019',
      phoneDisplay: '777 000 019 967+',
      address: 'الجبين - الشارع العام',
      areas: 'يغطي مدينة الجبين وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    },
    {
      id: 'mahweet',
      name: 'المحويت',
      isHQ: false,
      agentName: 'مؤسسة المحويت التجارية',
      phone: '+967777000020',
      phoneDisplay: '777 000 020 967+',
      address: 'المحويت - الشارع العام',
      areas: 'يغطي مدينة المحويت وكافة مديريات المحافظة',
      hours: 'السبت - الخميس، 8 صباحًا حتى 6 مساءً'
    }
  ];

  /* =======================================================================
     2. تفعيل قائمة الثلاث شرط (Hamburger Menu)
     ======================================================================= */
  var hamburgerBtn = document.getElementById('hamburgerBtn');
  var mainNav = document.getElementById('mainNav');
  var navOverlay = document.getElementById('navOverlay');
  var navCloseBtn = document.getElementById('navCloseBtn');

  function openMobileNav() {
    mainNav.classList.add('active');
    navOverlay.classList.add('active');
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mainNav.classList.remove('active');
    navOverlay.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    var openSubmenus = document.querySelectorAll('.has-submenu.open');
    for (var i = 0; i < openSubmenus.length; i++) {
      openSubmenus[i].classList.remove('open');
      var toggleBtn = openSubmenus[i].querySelector('.submenu-toggle');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', function () {
      if (mainNav.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeMobileNav);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMobileNav);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('active')) {
      closeMobileNav();
    }
  });

  /* القوائم الفرعية (خدماتنا / مناطق التغطية) */
  var submenuToggles = document.querySelectorAll('.submenu-toggle');
  for (var s = 0; s < submenuToggles.length; s++) {
    submenuToggles[s].addEventListener('click', function (e) {
      e.preventDefault();
      var parentLi = this.closest('.has-submenu');
      var isMobile = window.innerWidth <= 860;

      if (!isMobile) {
        return;
      }

      var isOpen = parentLi.classList.contains('open');

      var allSubmenus = document.querySelectorAll('.has-submenu');
      for (var k = 0; k < allSubmenus.length; k++) {
        allSubmenus[k].classList.remove('open');
        var btn = allSubmenus[k].querySelector('.submenu-toggle');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      }

      if (!isOpen) {
        parentLi.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* إغلاق القائمة عند الضغط على رابط مباشر (وليس زر القوائم الفرعية) */
  var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  for (var n = 0; n < navLinks.length; n++) {
    navLinks[n].addEventListener('click', function () {
      if (window.innerWidth <= 860) {
        closeMobileNav();
      }
    });
  }

  /* الانتقال المباشر لمحافظة محددة من قائمة "مناطق التغطية" */
  var govJumpLinks = document.querySelectorAll('[data-gov-jump]');
  for (var g = 0; g < govJumpLinks.length; g++) {
    govJumpLinks[g].addEventListener('click', function () {
      var targetId = this.getAttribute('data-gov-jump');
      window.setTimeout(function () {
        selectGovernorate(targetId);
      }, 350);
    });
  }

  /* =======================================================================
     3. تثبيت الهيدر مع ظل عند التمرير + زر الصعود للأعلى
     ======================================================================= */
  var siteHeader = document.getElementById('siteHeader');
  var backToTopBtn = document.getElementById('backToTop');

  function handleScrollEffects() {
    if (window.scrollY > 30) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScrollEffects);
  handleScrollEffects();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =======================================================================
     4. ظهور العناصر تدريجيًا عند التمرير (Reveal on Scroll)
     ======================================================================= */
  var animatedItems = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    animatedItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    animatedItems.forEach(function (item) {
      item.classList.add('in-view');
    });
  }

  /* =======================================================================
     5. شبكة الوكلاء التفاعلية حسب المحافظة
     ======================================================================= */
  var governoratesListEl = document.getElementById('governoratesList');
  var agentDetailEl = document.getElementById('agentDetail');
  var contactGovernorateSelect = document.getElementById('governorate');

  function escapeHTML(value) {
    var div = document.createElement('div');
    div.textContent = value === undefined || value === null ? '' : String(value);
    return div.innerHTML;
  }

  function renderGovernoratesList() {
    if (!governoratesListEl) {
      return;
    }

    var html = '';
    for (var i = 0; i < governorates.length; i++) {
      var gov = governorates[i];
      html += '<button type="button" class="gov-btn" data-gov-id="' + gov.id + '" role="listitem">';
      if (gov.isHQ) {
        html += '<span class="hq-dot" aria-hidden="true"></span>';
      }
      html += escapeHTML(gov.name) + '</button>';
    }
    governoratesListEl.innerHTML = html;

    var govButtons = governoratesListEl.querySelectorAll('.gov-btn');
    for (var b = 0; b < govButtons.length; b++) {
      govButtons[b].addEventListener('click', function () {
        selectGovernorate(this.getAttribute('data-gov-id'));
      });
    }
  }

  function findGovernorate(id) {
    for (var i = 0; i < governorates.length; i++) {
      if (governorates[i].id === id) {
        return governorates[i];
      }
    }
    return null;
  }

  function selectGovernorate(id) {
    var gov = findGovernorate(id);
    if (!gov || !agentDetailEl) {
      return;
    }

    var govButtons = governoratesListEl.querySelectorAll('.gov-btn');
    for (var b = 0; b < govButtons.length; b++) {
      if (govButtons[b].getAttribute('data-gov-id') === id) {
        govButtons[b].classList.add('active');
      } else {
        govButtons[b].classList.remove('active');
      }
    }

    var whatsappNumber = gov.phone.replace('+', '');

    var detailHTML = '<div class="agent-card">';
    detailHTML += '<div class="agent-card-header">';
    detailHTML += '<h3>محافظة ' + escapeHTML(gov.name) + '</h3>';
    if (gov.isHQ) {
      detailHTML += '<span class="badge-hq">المركز الرئيسي</span>';
    }
    detailHTML += '</div>';
    detailHTML += '<dl class="agent-card-info">';
    detailHTML += '<div><dt>اسم الوكيل / المكتب</dt><dd>' + escapeHTML(gov.agentName) + '</dd></div>';
    detailHTML += '<div><dt>رقم التواصل</dt><dd><a href="tel:' + escapeHTML(gov.phone) + '">' + escapeHTML(gov.phoneDisplay) + '</a></dd></div>';
    detailHTML += '<div><dt>العنوان</dt><dd>' + escapeHTML(gov.address) + '</dd></div>';
    detailHTML += '<div><dt>نطاق التغطية</dt><dd>' + escapeHTML(gov.areas) + '</dd></div>';
    detailHTML += '<div><dt>ساعات العمل</dt><dd>' + escapeHTML(gov.hours) + '</dd></div>';
    detailHTML += '</dl>';
    detailHTML += '<a class="btn-outline-light" href="https://wa.me/' + encodeURIComponent(whatsappNumber) + '" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a>';
    detailHTML += '</div>';

    agentDetailEl.innerHTML = detailHTML;

    if (contactGovernorateSelect) {
      contactGovernorateSelect.value = gov.name;
    }
  }

  function populateContactGovernorateSelect() {
    if (!contactGovernorateSelect) {
      return;
    }
    var html = '<option value="">اختر المحافظة</option>';
    for (var i = 0; i < governorates.length; i++) {
      html += '<option value="' + escapeHTML(governorates[i].name) + '">' + escapeHTML(governorates[i].name) + '</option>';
    }
    contactGovernorateSelect.innerHTML = html;
  }

  renderGovernoratesList();
  populateContactGovernorateSelect();

  var defaultGov = governorates.find(function (g) { return g.isHQ; }) || governorates[0];
  if (defaultGov) {
    selectGovernorate(defaultGov.id);
  }

  /* =======================================================================
     6. جلب وعرض المنتجات ديناميكيًا من بيانات لوحة التحكم (CMS)
     ======================================================================= */
  var productsGridEl = document.getElementById('productsGrid');
  var productsEmptyEl = document.getElementById('productsEmpty');
  var productsErrorEl = document.getElementById('productsError');
  var productFiltersEl = document.getElementById('productFilters');

  var allProducts = [];
  var activeCategory = 'الكل';

  function buildProductCard(product) {
    var imageUrl = product.image ? product.image : '';
    var title = product.title ? product.title : 'منتج بدون عنوان';
    var description = product.description ? product.description : '';
    var category = product.category ? product.category : 'منتجات عامة';

    var card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-category', category);

    var mediaHTML = '';
    if (imageUrl) {
      mediaHTML = '<div class="product-card-media"><img src="' + escapeHTML(imageUrl) + '" alt="' + escapeHTML(title) + '" loading="lazy"></div>';
    }

    card.innerHTML =
      mediaHTML +
      '<div class="product-card-body">' +
      '<span class="product-card-tag">' + escapeHTML(category) + '</span>' +
      '<h3 class="product-card-title">' + escapeHTML(title) + '</h3>' +
      '<p class="product-card-desc">' + escapeHTML(description) + '</p>' +
      '</div>';

    return card;
  }

  function renderProductFilters() {
    if (!productFiltersEl) {
      return;
    }

    var categories = ['الكل'];
    for (var i = 0; i < allProducts.length; i++) {
      var cat = allProducts[i].category || 'منتجات عامة';
      if (categories.indexOf(cat) === -1) {
        categories.push(cat);
      }
    }

    if (categories.length <= 2) {
      productFiltersEl.hidden = true;
      return;
    }

    var html = '';
    for (var c = 0; c < categories.length; c++) {
      var activeClass = categories[c] === activeCategory ? ' active' : '';
      html += '<button type="button" class="filter-btn' + activeClass + '" data-category="' + escapeHTML(categories[c]) + '">' + escapeHTML(categories[c]) + '</button>';
    }
    productFiltersEl.innerHTML = html;
    productFiltersEl.hidden = false;

    var filterButtons = productFiltersEl.querySelectorAll('.filter-btn');
    for (var f = 0; f < filterButtons.length; f++) {
      filterButtons[f].addEventListener('click', function () {
        activeCategory = this.getAttribute('data-category');
        applyProductFilter();

        var allFilterButtons = productFiltersEl.querySelectorAll('.filter-btn');
        for (var fb = 0; fb < allFilterButtons.length; fb++) {
          allFilterButtons[fb].classList.toggle('active', allFilterButtons[fb] === this);
        }
      });
    }
  }

  function applyProductFilter() {
    var cards = productsGridEl.querySelectorAll('.product-card');
    for (var i = 0; i < cards.length; i++) {
      var cardCategory = cards[i].getAttribute('data-category');
      if (activeCategory === 'الكل' || cardCategory === activeCategory) {
        cards[i].classList.remove('is-hidden');
      } else {
        cards[i].classList.add('is-hidden');
      }
    }
  }

  function renderProducts(products) {
    allProducts = products || [];
    productsGridEl.innerHTML = '';

    if (allProducts.length === 0) {
      productsEmptyEl.hidden = false;
      return;
    }

    productsEmptyEl.hidden = true;

    var fragment = document.createDocumentFragment();
    for (var i = 0; i < allProducts.length; i++) {
      fragment.appendChild(buildProductCard(allProducts[i]));
    }
    productsGridEl.appendChild(fragment);

    renderProductFilters();
    applyProductFilter();
  }

  function loadProducts() {
    fetch('data/products.json', { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('فشل تحميل ملف المنتجات');
        }
        return response.json();
      })
      .then(function (data) {
        var items = (data && data.items) ? data.items : [];
        renderProducts(items);
      })
      .catch(function (error) {
        productsGridEl.innerHTML = '';
        productsErrorEl.hidden = false;
        console.error('خطأ في تحميل المنتجات:', error);
      });
  }

  loadProducts();

  /* =======================================================================
     7. التحقق من صحة نموذج الاتصال (الاسم والهاتف اليمني المكون من 9 أرقام)
     ======================================================================= */
  var contactForm = document.getElementById('contactForm');
  var nameInput = document.getElementById('name');
  var phoneInput = document.getElementById('phone');
  var messageInput = document.getElementById('message');
  var nameError = document.getElementById('nameError');
  var phoneError = document.getElementById('phoneError');
  var messageError = document.getElementById('messageError');
  var submitBtn = document.getElementById('submitBtn');
  var formSuccess = document.getElementById('formSuccess');
  var formErrorGeneral = document.getElementById('formErrorGeneral');

  function setFieldError(inputEl, errorEl, message) {
    if (message) {
      inputEl.closest('.form-group').classList.add('has-error');
      errorEl.textContent = message;
    } else {
      inputEl.closest('.form-group').classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateName() {
    var value = nameInput.value.trim();
    if (value.length < 3) {
      setFieldError(nameInput, nameError, 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل)');
      return false;
    }
    var nameRegex = /^[\u0600-\u06FFa-zA-Z\s]+$/;
    if (!nameRegex.test(value)) {
      setFieldError(nameInput, nameError, 'يرجى إدخال اسم صحيح يحتوي على حروف فقط');
      return false;
    }
    setFieldError(nameInput, nameError, '');
    return true;
  }

  function normalizeYemeniPhone(rawValue) {
    var digitsOnly = rawValue.replace(/[^0-9]/g, '');

    if (digitsOnly.indexOf('00967') === 0) {
      digitsOnly = digitsOnly.substring(5);
    } else if (digitsOnly.indexOf('967') === 0) {
      digitsOnly = digitsOnly.substring(3);
    }

    if (digitsOnly.indexOf('0') === 0) {
      digitsOnly = digitsOnly.substring(1);
    }

    return digitsOnly;
  }

  function validatePhone() {
    var rawValue = phoneInput.value.trim();
    if (rawValue.length === 0) {
      setFieldError(phoneInput, phoneError, 'يرجى إدخال رقم الهاتف');
      return false;
    }

    var normalized = normalizeYemeniPhone(rawValue);
    var yemeniPhoneRegex = /^7[0-9]{8}$/;

    if (!yemeniPhoneRegex.test(normalized)) {
      setFieldError(phoneInput, phoneError, 'يرجى إدخال رقم هاتف يمني صحيح مكوّن من 9 أرقام ويبدأ بـ 7');
      return false;
    }

    setFieldError(phoneInput, phoneError, '');
    return true;
  }

  function validateMessage() {
    var value = messageInput.value.trim();
    if (value.length < 10) {
      setFieldError(messageInput, messageError, 'يرجى كتابة تفاصيل الطلب (10 أحرف على الأقل)');
      return false;
    }
    setFieldError(messageInput, messageError, '');
    return true;
  }

  if (nameInput) {
    nameInput.addEventListener('blur', validateName);
  }
  if (phoneInput) {
    phoneInput.addEventListener('blur', validatePhone);
    phoneInput.addEventListener('input', function () {
      phoneInput.value = phoneInput.value.replace(/[^\d+\s]/g, '');
    });
  }
  if (messageInput) {
    messageInput.addEventListener('blur', validateMessage);
  }

  function encodeFormData(formElement) {
    var formData = new FormData(formElement);
    var params = [];
    formData.forEach(function (value, key) {
      params.push(encodeURIComponent(key) + '=' + encodeURIComponent(value));
    });
    return params.join('&');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      formSuccess.hidden = true;
      formErrorGeneral.hidden = true;

      var isNameValid = validateName();
      var isPhoneValid = validatePhone();
      var isMessageValid = validateMessage();

      if (!isNameValid || !isPhoneValid || !isMessageValid) {
        var firstError = contactForm.querySelector('.has-error input, .has-error textarea');
        if (firstError) {
          firstError.focus();
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-label').textContent = 'جاري الإرسال...';

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(contactForm)
      })
        .then(function (response) {
          if (response.ok) {
            formSuccess.hidden = false;
            contactForm.reset();
            populateContactGovernorateSelect();
          } else {
            throw new Error('فشل إرسال النموذج');
          }
        })
        .catch(function (error) {
          formErrorGeneral.hidden = false;
          console.error('خطأ في إرسال النموذج:', error);
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.querySelector('.btn-label').textContent = 'إرسال الطلب';
        });
    });
  }

  /* =======================================================================
     8. السنة الحالية في حقوق النشر بالفوتر
     ======================================================================= */
  var currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

});
