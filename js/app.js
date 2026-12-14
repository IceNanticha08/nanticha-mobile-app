/**
 * Lost & Found System - Main Application Controller
 * พัฒนาด้วย Vanilla JavaScript ควบคุม Navigation, Rendering, Form Handling
 * เป็น Frontend Prototype จำลองการทำงานตามข้อกำหนด (ยังไม่มี Backend/Database จริง)
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    items: [...MOCK_ITEMS],
    categories: [...MOCK_CATEGORIES],
    locations: [...MOCK_LOCATIONS],
    chats: [...MOCK_CHAT_MESSAGES],
    notifications: [...MOCK_NOTIFICATIONS],
    currentUser: { ...MOCK_USER },
    activeScreen: 'screen-home',
    screenHistory: ['screen-home'],
    activeDetailItem: null,
    activeChatItem: MOCK_ITEMS[0], // กระเป๋าสตางค์สีดำ
    createFormData: {
      type: '',
      title: '',
      category: '',
      image: '',
      color: '',
      location: '',
      specificLocation: '',
      date: '',
      time: '',
      description: ''
    },
    verificationStatus: 'ยังไม่ได้ส่ง'
  };

  // =========================================================================
  // DOM Elements Cache
  // =========================================================================
  const dom = {
    // Navigation & Header
    headerBack: document.getElementById('btnHeaderBack'),
    headerLogo: document.getElementById('headerLogo'),
    headerTitle: document.getElementById('headerTitle'),
    headerNotifBtn: document.getElementById('btnHeaderNotif'),
    headerNotifDot: document.getElementById('headerNotifDot'),
    headerProfileBtn: document.getElementById('btnHeaderProfile'),
    bottomNavItems: document.querySelectorAll('.bottom-nav .nav-item'),

    // Screens
    screenViews: document.querySelectorAll('.screen-view'),

    // Home Screen
    homeMatchContainer: document.getElementById('homeMatchContainer'),
    homeRecentList: document.getElementById('homeRecentList'),
    homeFilterChips: document.getElementById('homeFilterChips'),
    btnHomeLost: document.getElementById('btnHomeLost'),
    btnHomeFound: document.getElementById('btnHomeFound'),
    homeSearchTrigger: document.getElementById('homeSearchTrigger'),
    linkViewAllMatches: document.getElementById('linkViewAllMatches'),
    linkViewAllSearch: document.getElementById('linkViewAllSearch'),

    // Search Screen
    searchKeyword: document.getElementById('searchKeyword'),
    filterCategory: document.getElementById('filterCategory'),
    filterLocation: document.getElementById('filterLocation'),
    filterDate: document.getElementById('filterDate'),
    filterStatus: document.getElementById('filterStatus'),
    btnApplyFilter: document.getElementById('btnApplyFilter'),
    btnClearFilter: document.getElementById('btnClearFilter'),
    searchResultCount: document.getElementById('searchResultCount'),
    searchResultList: document.getElementById('searchResultList'),

    // Create Post Wizard
    wizardNode1: document.getElementById('wizardNode1'),
    wizardNode2: document.getElementById('wizardNode2'),
    wizardNode3: document.getElementById('wizardNode3'),
    wizardProgressLine: document.getElementById('wizardProgressLine'),
    wizardStep1Content: document.getElementById('wizardStep1Content'),
    wizardStep2Content: document.getElementById('wizardStep2Content'),
    wizardStep3Content: document.getElementById('wizardStep3Content'),
    selectTypeLost: document.getElementById('selectTypeLost'),
    selectTypeFound: document.getElementById('selectTypeFound'),
    postTypeErrorFeedback: document.getElementById('postTypeErrorFeedback'),
    createTitle: document.getElementById('createTitle'),
    createCategory: document.getElementById('createCategory'),
    btnWizardNext1: document.getElementById('btnWizardNext1'),

    imageUploadDropzone: document.getElementById('imageUploadDropzone'),
    createImageInput: document.getElementById('createImageInput'),
    imagePreview: document.getElementById('imagePreview'),
    imageUploadPrompt: document.getElementById('imageUploadPrompt'),
    createColor: document.getElementById('createColor'),
    createLocation: document.getElementById('createLocation'),
    createSpecificLocation: document.getElementById('createSpecificLocation'),
    createDate: document.getElementById('createDate'),
    createTime: document.getElementById('createTime'),
    createDescription: document.getElementById('createDescription'),
    btnWizardBack2: document.getElementById('btnWizardBack2'),
    btnWizardNext2: document.getElementById('btnWizardNext2'),

    reviewImageContainer: document.getElementById('reviewImageContainer'),
    reviewImage: document.getElementById('reviewImage'),
    reviewType: document.getElementById('reviewType'),
    reviewTitle: document.getElementById('reviewTitle'),
    reviewCategory: document.getElementById('reviewCategory'),
    reviewColor: document.getElementById('reviewColor'),
    reviewLocation: document.getElementById('reviewLocation'),
    reviewDateTime: document.getElementById('reviewDateTime'),
    reviewDescription: document.getElementById('reviewDescription'),
    btnWizardEdit3: document.getElementById('btnWizardEdit3'),
    btnWizardSubmit: document.getElementById('btnWizardSubmit'),

    // Detail Screen
    detailViewContent: document.getElementById('detailViewContent'),

    // Smart Matching Screen
    smartMatchListContainer: document.getElementById('smartMatchListContainer'),

    // Chat Screen
    chatContextThumb: document.getElementById('chatContextThumb'),
    chatContextTitle: document.getElementById('chatContextTitle'),
    chatContextStatus: document.getElementById('chatContextStatus'),
    btnChatViewItem: document.getElementById('btnChatViewItem'),
    btnChatGoVerify: document.getElementById('btnChatGoVerify'),
    chatMessagesList: document.getElementById('chatMessagesList'),
    chatInputText: document.getElementById('chatInputText'),
    btnChatSend: document.getElementById('btnChatSend'),

    // Verification Screen
    verifySecretDetail: document.getElementById('verifySecretDetail'),
    verifyDropzone: document.getElementById('verifyDropzone'),
    verifyFileInput: document.getElementById('verifyFileInput'),
    verifyFileName: document.getElementById('verifyFileName'),
    verifyStatusBadge: document.getElementById('verifyStatusBadge'),
    btnSubmitVerification: document.getElementById('btnSubmitVerification'),

    // Notifications Screen
    notificationsList: document.getElementById('notificationsList'),
    btnMarkAllNotifsRead: document.getElementById('btnMarkAllNotifsRead'),

    // Profile Screen
    menuMyPosts: document.getElementById('menuMyPosts'),
    menuChats: document.getElementById('menuChats'),
    menuNotifs: document.getElementById('menuNotifs'),
    btnToggleLoginModal: document.getElementById('btnToggleLoginModal'),

    // Login Modal
    loginModal: document.getElementById('loginModal'),
    btnCloseLoginModal: document.getElementById('btnCloseLoginModal'),
    loginIdentifier: document.getElementById('loginIdentifier'),
    btnRequestOtp: document.getElementById('btnRequestOtp'),
    loginStep1: document.getElementById('loginStep1'),
    loginStep2: document.getElementById('loginStep2'),
    displayOtpTarget: document.getElementById('displayOtpTarget'),
    otpBoxes: document.querySelectorAll('.otp-box'),
    otpErrorFeedback: document.getElementById('otpErrorFeedback'),
    btnVerifyOtp: document.getElementById('btnVerifyOtp'),
    btnBackToLogin1: document.getElementById('btnBackToLogin1'),

    // Toast Container
    toastContainer: document.getElementById('toastContainer')
  };

  // =========================================================================
  // Toast Notification Utility
  // =========================================================================
  function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // =========================================================================
  // Navigation & Routing System
  // =========================================================================
  const screenTitles = {
    'screen-home': '',
    'screen-search': 'ค้นหาและกรองสิ่งของ',
    'screen-create': 'สร้างประกาศ',
    'screen-detail': 'รายละเอียดประกาศ',
    'screen-matching': 'รายการที่อาจตรงกัน',
    'screen-chat': 'ห้องสนทนา',
    'screen-verify': 'ยืนยันความเป็นเจ้าของ',
    'screen-notifications': 'การแจ้งเตือน',
    'screen-profile': 'บัญชีและประกาศของฉัน'
  };

  function navigateTo(screenId, { addToHistory = true, title = null } = {}) {
    if (!document.getElementById(screenId)) return;

    // ซ่อนทุกหน้าจอ
    dom.screenViews.forEach(view => view.classList.remove('active'));

    // แสดงหน้าจอเป้าหมาย
    const targetScreen = document.getElementById(screenId);
    targetScreen.classList.add('active');

    // เลื่อนขึ้นบนสุด
    window.scrollTo({ top: 0, behavior: 'instant' });

    // จัดการ History
    if (addToHistory && state.screenHistory[state.screenHistory.length - 1] !== screenId) {
      state.screenHistory.push(screenId);
    }
    state.activeScreen = screenId;

    // อัปเดต Top Header
    if (screenId === 'screen-home') {
      dom.headerLogo.style.display = 'flex';
      dom.headerBack.style.display = 'none';
      dom.headerTitle.style.display = 'none';
    } else {
      dom.headerLogo.style.display = 'none';
      dom.headerBack.style.display = 'flex';
      dom.headerTitle.style.display = 'block';
      dom.headerTitle.textContent = title || screenTitles[screenId] || 'Lost & Found';
    }

    // อัปเดต Bottom Navigation Highlight
    dom.bottomNavItems.forEach(item => {
      const target = item.getAttribute('data-screen');
      if (target === screenId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // เรียก Render ประจำหน้านั้นๆ เมื่อเข้าถึง
    if (screenId === 'screen-home') {
      renderHomeScreen();
    } else if (screenId === 'screen-search') {
      renderSearchScreen();
    } else if (screenId === 'screen-matching') {
      renderSmartMatchingScreen();
    } else if (screenId === 'screen-chat') {
      renderChatScreen();
    } else if (screenId === 'screen-notifications') {
      renderNotificationsScreen();
    }
  }

  function goBack() {
    if (state.screenHistory.length > 1) {
      state.screenHistory.pop(); // เอาหน้าปัจจุบันออก
      const previousScreen = state.screenHistory[state.screenHistory.length - 1];
      navigateTo(previousScreen, { addToHistory: false });
    } else {
      navigateTo('screen-home', { addToHistory: false });
    }
  }

  // =========================================================================
  // Component Builders (Card Renderers)
  // =========================================================================
  function createItemCardHTML(item) {
    const badgeClass = item.status === 'กำลังตามหา' ? 'badge-lost' : (item.status === 'พบแล้ว' ? 'badge-found' : 'badge-returned');
    const typeIcon = item.type === 'lost' ? '🔴' : '🌱';

    return `
      <div class="item-card" data-item-id="${item.id}">
        <div class="item-card-img-wrapper">
          <img src="${item.image}" alt="${item.title}" class="item-card-img" loading="lazy">
        </div>
        <div class="item-card-content">
          <div>
            <div class="item-card-header">
              <span class="badge ${badgeClass}">${item.status}</span>
              <span style="font-size: 11px; color: var(--text-muted); font-weight: 500;">${typeIcon} ${item.typeText}</span>
            </div>
            <div class="item-card-title">${item.title}</div>
            <div class="item-card-meta">
              <div class="item-card-meta-line">📍 ${item.location}</div>
              <div class="item-card-meta-line">📅 ${item.date} • 🕒 ${item.time} น.</div>
            </div>
          </div>
          <div class="item-card-footer">
            <span class="badge badge-sky">${item.category}</span>
            <span style="font-size: 11.5px; color: var(--primary); font-weight: 600;">ดูรายละเอียด &gt;</span>
          </div>
        </div>
      </div>
    `;
  }

  function createMatchCardHTML(item) {
    return `
      <div class="match-card" data-item-id="${item.id}">
        <div class="match-card-badge">🌿 แนะนำจับคู่ (Smart Match)</div>
        <div style="display: flex; gap: 12px; align-items: center;">
          <div class="item-card-img-wrapper" style="width: 64px; height: 64px;">
            <img src="${item.image}" alt="${item.title}" class="item-card-img">
          </div>
          <div style="flex: 1; min-width: 0;">
            <div style="font-weight: 600; font-size: 13.5px; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              ${item.title}
            </div>
            <div style="font-size: 11.5px; color: var(--text-secondary); margin-top: 2px;">
              📍 ${item.location} • 📅 ${item.date}
            </div>
            <div class="match-card-reason">
              ${item.matchReasonText || item.matchReason || 'ข้อมูลหมวดหมู่และสีตรงกัน'}
            </div>
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
          <button type="button" class="btn btn-sm btn-outline-primary btn-view-match" data-item-id="${item.id}">
            ตรวจสอบรายการนี้
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Screen 01: Home Screen Logic
  // =========================================================================
  function renderHomeScreen(filterType = 'all') {
    // 1. Render Smart Match Suggestions
    const matchedItems = SmartMatcher.getGeneralMatches(state.items);
    if (matchedItems.length > 0) {
      dom.homeMatchContainer.innerHTML = createMatchCardHTML(matchedItems[0]);
    } else {
      dom.homeMatchContainer.innerHTML = `
        <div class="card" style="text-align: center; color: var(--text-muted); font-size: 12px; padding: 12px;">
          ยังไม่มีรายการแนะนำในขณะนี้
        </div>
      `;
    }

    // 2. Render Recent Items with Filter
    let filteredList = [...state.items];
    if (filterType === 'lost') {
      filteredList = filteredList.filter(i => i.type === 'lost');
    } else if (filterType === 'found') {
      filteredList = filteredList.filter(i => i.type === 'found');
    } else if (filterType === 'returned') {
      filteredList = filteredList.filter(i => i.status === 'ส่งคืนแล้ว');
    }

    if (filteredList.length === 0) {
      dom.homeRecentList.innerHTML = `
        <div class="card" style="text-align: center; color: var(--text-muted); padding: 24px;">
          ไม่พบรายการในหมวดนี้
        </div>
      `;
    } else {
      dom.homeRecentList.innerHTML = filteredList.map(createItemCardHTML).join('');
    }

    // Attach Click Events to Cards
    attachCardClickListeners();
  }

  function attachCardClickListeners() {
    document.querySelectorAll('.item-card, .match-card, .btn-view-match').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = el.getAttribute('data-item-id') || el.closest('[data-item-id]')?.getAttribute('data-item-id');
        if (itemId) {
          openItemDetail(itemId);
        }
      });
    });
  }

  // =========================================================================
  // Screen 02: Search & Filter Logic (FR-03)
  // =========================================================================
  function initSearchFilters() {
    // Dropdown Categories
    dom.filterCategory.innerHTML = state.categories.map(c => `<option value="${c}">${c}</option>`).join('');

    // Dropdown Locations
    dom.filterLocation.innerHTML = state.locations.map(l => `<option value="${l}">${l}</option>`).join('');
  }

  function renderSearchScreen() {
    const keyword = dom.searchKeyword.value.trim().toLowerCase();
    const cat = dom.filterCategory.value;
    const loc = dom.filterLocation.value;
    const date = dom.filterDate.value;
    const status = dom.filterStatus.value;

    let results = state.items.filter(item => {
      // Keyword
      if (keyword) {
        const titleMatch = item.title.toLowerCase().includes(keyword);
        const descMatch = item.description.toLowerCase().includes(keyword);
        const colorMatch = item.color && item.color.toLowerCase().includes(keyword);
        if (!titleMatch && !descMatch && !colorMatch) return false;
      }
      // Category
      if (cat && cat !== 'ทั้งหมด' && item.category !== cat) {
        return false;
      }
      // Location
      if (loc && loc !== 'ทั้งหมด' && item.location !== loc) {
        return false;
      }
      // Date
      if (date && item.date !== date) {
        return false;
      }
      // Status
      if (status && status !== 'ทั้งหมด' && item.status !== status) {
        return false;
      }

      return true;
    });

    dom.searchResultCount.textContent = `ผลการค้นหา (${results.length} รายการ)`;

    if (results.length === 0) {
      dom.searchResultList.innerHTML = `
        <div class="card" style="text-align: center; color: var(--text-muted); padding: 32px 16px;">
          <div style="font-size: 32px; margin-bottom: 8px;">🔍</div>
          <p style="font-weight: 600; color: var(--text-secondary);">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</p>
          <p style="font-size: 12px; margin-top: 4px;">ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อค้นหาใหม่</p>
        </div>
      `;
    } else {
      dom.searchResultList.innerHTML = results.map(createItemCardHTML).join('');
      attachCardClickListeners();
    }
  }

  // =========================================================================
  // Screen 03-05: 3-Step Wizard for Create Post (FR-01, NFR-02)
  // =========================================================================
  let wizardStep = 1;

  function initWizardOptions() {
    // Populate Categories (exclude "ทั้งหมด")
    const validCats = state.categories.filter(c => c !== 'ทั้งหมด');
    dom.createCategory.innerHTML = `
      <option value="">-- กรุณาเลือกหมวดหมู่ --</option>
      ${validCats.map(c => `<option value="${c}">${c}</option>`).join('')}
    `;

    // Populate Locations
    const validLocs = state.locations.filter(l => l !== 'ทั้งหมด');
    dom.createLocation.innerHTML = `
      <option value="">-- เลือกสถานที่หลัก --</option>
      ${validLocs.map(l => `<option value="${l}">${l}</option>`).join('')}
    `;

    // Default Date to Today
    const todayStr = new Date().toISOString().split('T')[0];
    dom.createDate.value = todayStr;
    dom.createTime.value = "12:00";
  }

  function setWizardStep(step) {
    wizardStep = step;

    // Reset view visibility
    dom.wizardStep1Content.style.display = step === 1 ? 'block' : 'none';
    dom.wizardStep2Content.style.display = step === 2 ? 'block' : 'none';
    dom.wizardStep3Content.style.display = step === 3 ? 'block' : 'none';

    // Update Step Nodes
    dom.wizardNode1.className = 'wizard-node ' + (step >= 1 ? (step > 1 ? 'completed' : 'active') : '');
    dom.wizardNode2.className = 'wizard-node ' + (step >= 2 ? (step > 2 ? 'completed' : 'active') : '');
    dom.wizardNode3.className = 'wizard-node ' + (step === 3 ? 'active' : '');

    // Update Progress Line
    const percent = (step - 1) * 50;
    dom.wizardProgressLine.style.width = percent + '%';

    // Update Header Title
    dom.headerTitle.textContent = `สร้างประกาศ (${step}/3)`;
  }

  function selectPostType(type) {
    state.createFormData.type = type;
    const typeInput = document.getElementById('createTypeInput');
    if (typeInput) {
      typeInput.value = type;
    }
    dom.postTypeErrorFeedback.style.display = 'none';

    if (type === 'lost') {
      dom.selectTypeLost.classList.add('selected-lost');
      dom.selectTypeFound.classList.remove('selected-found');
    } else {
      dom.selectTypeFound.classList.add('selected-found');
      dom.selectTypeLost.classList.remove('selected-lost');
    }
  }

  // =========================================================================
  // Screen 06: Item Detail Logic (FR-01, FR-02)
  // =========================================================================
  function openItemDetail(itemId) {
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;

    state.activeDetailItem = item;
    const badgeClass = item.status === 'กำลังตามหา' ? 'badge-lost' : (item.status === 'พบแล้ว' ? 'badge-found' : 'badge-returned');
    const typeLabel = item.type === 'lost' ? '🔴 ประกาศตามหาของหาย' : '🟢 ประกาศแจ้งเก็บของได้';

    // Smart Matches for this item
    const matches = SmartMatcher.findMatchesForItem(item, state.items);
    let matchesHTML = '';
    if (matches.length > 0) {
      matchesHTML = `
        <div style="margin-top: 18px;">
          <div class="section-header">
            <h3 class="section-title">🎯 รายการที่ระบบแนะนำว่าอาจตรงกัน (${matches.length})</h3>
          </div>
          ${matches.slice(0, 2).map(createMatchCardHTML).join('')}
        </div>
      `;
    }

    dom.detailViewContent.innerHTML = `
      <div class="card" style="padding: 0; overflow: hidden; margin-bottom: 14px;">
        <img src="${item.image}" alt="${item.title}" style="width: 100%; max-height: 260px; object-fit: cover;">
        <div style="padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span class="badge ${badgeClass}" style="font-size: 12px;">${item.status}</span>
            <span style="font-size: 11px; font-weight: 600; color: var(--text-secondary);">${typeLabel}</span>
          </div>

          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">
            ${item.title}
          </h2>

          <div style="background-color: var(--bg-subtle); border-radius: var(--radius-md); padding: 12px; margin-bottom: 14px;">
            <div class="review-row">
              <span class="review-label">🏷️ หมวดหมู่:</span>
              <span class="review-val">${item.category}</span>
            </div>
            <div class="review-row">
              <span class="review-label">🎨 สี/ลักษณะ:</span>
              <span class="review-val">${item.color || '-'}</span>
            </div>
            <div class="review-row">
              <span class="review-label">📍 สถานที่:</span>
              <span class="review-val">${item.location} ${item.specificLocation ? '(' + item.specificLocation + ')' : ''}</span>
            </div>
            <div class="review-row">
              <span class="review-label">📅 วันเวลา:</span>
              <span class="review-val">${item.date} เวลา ${item.time} น.</span>
            </div>
            <div class="review-row">
              <span class="review-label">👤 ผู้แจ้ง:</span>
              <span class="review-val">${item.reporterName}</span>
            </div>
            <div class="review-row">
              <span class="review-label">🔒 เบอร์ติดต่อ:</span>
              <span class="review-val" style="color: var(--text-muted); font-size: 11px;">
                ${item.reporterContactMasked} (ติดต่อผ่าน In-app Chat เพื่อความปลอดภัย)
              </span>
            </div>
          </div>

          <div>
            <h4 style="font-size: 13px; font-weight: 600; margin-bottom: 6px;">รายละเอียดเพิ่มเติม</h4>
            <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
              ${item.description}
            </p>
          </div>

          <!-- In-app Chat Action Button -->
          <div style="margin-top: 20px;">
            <button type="button" class="btn btn-primary btn-block btn-lg" id="btnDetailStartChat">
              💬 เริ่มแชทกับผู้ประกาศ
            </button>
          </div>
        </div>
      </div>

      ${matchesHTML}
    `;

    // Handle Start Chat Button
    document.getElementById('btnDetailStartChat')?.addEventListener('click', () => {
      startChatWithItem(item);
    });

    attachCardClickListeners();
    navigateTo('screen-detail', { title: 'รายละเอียดสิ่งของ' });
  }

  // =========================================================================
  // Screen 07: Smart Matching Screen Logic (FR-02)
  // =========================================================================
  function renderSmartMatchingScreen() {
    const allMatches = SmartMatcher.getGeneralMatches(state.items);
    if (allMatches.length === 0) {
      dom.smartMatchListContainer.innerHTML = `
        <div class="card" style="text-align: center; padding: 24px; color: var(--text-muted);">
          ไม่พบรายการที่จับคู่กันในขณะนี้
        </div>
      `;
    } else {
      dom.smartMatchListContainer.innerHTML = allMatches.map(createMatchCardHTML).join('');
      attachCardClickListeners();
    }
  }

  // =========================================================================
  // Screen 08: In-App Chat Logic (FR-04)
  // =========================================================================
  function startChatWithItem(item) {
    state.activeChatItem = item;
    navigateTo('screen-chat', { title: `แชท: ${item.title}` });
  }

  function renderChatScreen() {
    const item = state.activeChatItem || state.items[0];
    dom.chatContextThumb.src = item.image;
    dom.chatContextThumb.alt = item.title;
    dom.chatContextTitle.textContent = item.title;
    dom.chatContextStatus.textContent = `สถานะ: ${item.status} (${item.location})`;

    dom.chatMessagesList.innerHTML = state.chats.map(msg => `
      <div class="chat-bubble-row ${msg.isMe ? 'me' : 'other'}">
        <div class="chat-sender-name">${msg.senderName}</div>
        <div class="chat-bubble">${msg.text}</div>
        <div class="chat-timestamp">${msg.time}</div>
      </div>
    `).join('');

    // Scroll to bottom
    dom.chatMessagesList.scrollTop = dom.chatMessagesList.scrollHeight;
  }

  function sendChatMessage() {
    const rawText = dom.chatInputText.value.trim();
    if (!rawText) return;

    // Mask Phone Number if entered (Security & Privacy NFR-03)
    const phoneRegex = /(0[0-9]{8,9})/g;
    const sanitizedText = rawText.replace(phoneRegex, '[เบอร์โทรศัพท์ถูกซ่อนตามนโยบายความเป็นส่วนตัว]');

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} น.`;

    // Append outgoing message
    state.chats.push({
      id: `msg-${Date.now()}`,
      sender: 'owner',
      senderName: 'ฉัน (ผู้ใช้งาน)',
      text: sanitizedText,
      time: timeStr,
      isMe: true
    });

    dom.chatInputText.value = '';
    renderChatScreen();

    // Auto-respond simulation from Finder after 1.2s
    setTimeout(() => {
      state.chats.push({
        id: `msg-reply-${Date.now()}`,
        sender: 'finder',
        senderName: state.activeChatItem ? state.activeChatItem.reporterName : 'ผู้พบของ',
        text: 'ได้รับข้อความแล้วครับ หากเป็นสิ่งของของคุณ รบกวนกดปุ่ม "ยืนยันความเป็นเจ้าของ" เพื่อความปลอดภัยนะครับ',
        time: timeStr,
        isMe: false
      });
      renderChatScreen();
    }, 1200);
  }

  // =========================================================================
  // Screen 09: Ownership Verification Logic (FR-05)
  // =========================================================================
  function initOwnershipVerification() {
    dom.verifyDropzone.addEventListener('click', () => {
      dom.verifyFileInput.click();
    });

    dom.verifyFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        dom.verifyFileName.textContent = `📎 แนบไฟล์: ${e.target.files[0].name}`;
      }
    });

    dom.btnSubmitVerification.addEventListener('click', () => {
      const secret = dom.verifySecretDetail.value.trim();
      const validation = FormValidator.validateVerificationForm({ secretDetail: secret });

      if (!validation.isValid) {
        FormValidator.showError(dom.verifySecretDetail, validation.errors.secretDetail);
        return;
      }
      FormValidator.clearError(dom.verifySecretDetail);

      // Simulation Notice (Strict Requirement)
      state.verificationStatus = 'รอตรวจสอบ (จำลอง)';
      dom.verifyStatusBadge.innerHTML = `<span class="badge badge-warning">รอตรวจสอบ (จำลอง)</span>`;

      showToast('⚠️ ส่งข้อมูลจำลองสำเร็จ! (สถานะ: รอตรวจสอบ - ระบบนี้เป็น Prototype ยังไม่มี Backend)');

      setTimeout(() => {
        alert(
          '【การจำลองส่งข้อมูลยืนยันตัวตนสำเร็จ】\n\n' +
          '• สถานะ: รอตรวจสอบหลักฐาน\n' +
          '• ข้อมูลเฉพาะ: ' + secret + '\n\n' +
          '⚠️ หมายเหตุตามข้อกำหนด: การทำงานนี้เป็นการจำลองฝั่ง Frontend ยังไม่มี Backend หรือฐานข้อมูลจัดเก็บจริง'
        );
      }, 300);
    });
  }

  // =========================================================================
  // Screen 10: Notifications Screen Logic (FR-06)
  // =========================================================================
  function renderNotificationsScreen() {
    dom.notificationsList.innerHTML = state.notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}" data-notif-id="${n.id}" data-item-id="${n.itemId}">
        <div class="notif-icon-box">${n.typeIcon}</div>
        <div class="notif-content">
          <div class="notif-title">${n.title}</div>
          <div class="notif-desc">${n.desc}</div>
          <div class="notif-time">${n.time}</div>
        </div>
        ${n.unread ? '<span class="unread-dot"></span>' : ''}
      </div>
    `).join('');

    // Update Header Bell Dot
    const hasUnread = state.notifications.some(n => n.unread);
    dom.headerNotifDot.style.display = hasUnread ? 'block' : 'none';

    // Click on Notif
    document.querySelectorAll('.notif-item').forEach(el => {
      el.addEventListener('click', () => {
        const notifId = el.getAttribute('data-notif-id');
        const notif = state.notifications.find(n => n.id === notifId);
        if (notif) {
          notif.unread = false;
          if (notif.type === 'chat') {
            navigateTo('screen-chat', { title: 'ห้องสนทนา' });
          } else if (notif.itemId) {
            openItemDetail(notif.itemId);
          }
        }
      });
    });
  }

  // =========================================================================
  // Screen 12: Login & OTP Logic
  // =========================================================================
  function initLoginModal() {
    dom.btnToggleLoginModal.addEventListener('click', () => {
      dom.loginModal.classList.add('active');
      dom.loginStep1.style.display = 'block';
      dom.loginStep2.style.display = 'none';
    });

    dom.btnCloseLoginModal.addEventListener('click', () => {
      dom.loginModal.classList.remove('active');
    });

    // Request OTP
    dom.btnRequestOtp.addEventListener('click', () => {
      const val = dom.loginIdentifier.value;
      const res = FormValidator.validateLoginInput(val);
      if (!res.isValid) {
        FormValidator.showError(dom.loginIdentifier, res.message);
        return;
      }
      FormValidator.clearError(dom.loginIdentifier);

      // Show OTP step
      dom.displayOtpTarget.textContent = val.includes('@') ? val : val.slice(0, 3) + '-***-' + val.slice(-4);
      dom.loginStep1.style.display = 'none';
      dom.loginStep2.style.display = 'block';

      // Auto focus first OTP input
      dom.otpBoxes[0].focus();
    });

    dom.btnBackToLogin1.addEventListener('click', () => {
      dom.loginStep1.style.display = 'block';
      dom.loginStep2.style.display = 'none';
    });

    // OTP Input Autoadvance
    dom.otpBoxes.forEach((box, idx) => {
      box.addEventListener('input', (e) => {
        if (e.target.value && idx < dom.otpBoxes.length - 1) {
          dom.otpBoxes[idx + 1].focus();
        }
      });
      box.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && idx > 0) {
          dom.otpBoxes[idx - 1].focus();
        }
      });
    });

    // Verify OTP Button
    dom.btnVerifyOtp.addEventListener('click', () => {
      const digits = Array.from(dom.otpBoxes).map(b => b.value);
      const validation = FormValidator.validateOtpCode(digits);

      if (!validation.isValid) {
        dom.otpErrorFeedback.textContent = validation.message;
        dom.otpErrorFeedback.style.display = 'block';
        return;
      }
      dom.otpErrorFeedback.style.display = 'none';

      // Simulation Toast
      showToast('⚠️ จำลองการยืนยัน OTP สำเร็จ! (Frontend Prototype)');
      dom.loginModal.classList.remove('active');
    });
  }

  // =========================================================================
  // Event Listeners Setup
  // =========================================================================
  function setupEventListeners() {
    // 1. Header Back & Actions
    dom.headerBack.addEventListener('click', goBack);
    dom.headerNotifBtn.addEventListener('click', () => {
      navigateTo('screen-notifications', { title: 'การแจ้งเตือน' });
    });
    dom.headerProfileBtn.addEventListener('click', () => {
      navigateTo('screen-profile', { title: 'บัญชีและประกาศของฉัน' });
    });

    // 2. Bottom Navigation
    dom.bottomNavItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetScreen = item.getAttribute('data-screen');
        if (targetScreen) {
          navigateTo(targetScreen);
        }
      });
    });

    // 3. Home Screen Fast Actions
    dom.homeSearchTrigger.addEventListener('click', () => {
      navigateTo('screen-search');
      dom.searchKeyword.focus();
    });

    dom.btnHomeLost.addEventListener('click', () => {
      selectPostType('lost');
      navigateTo('screen-create');
      setWizardStep(1);
    });

    dom.btnHomeFound.addEventListener('click', () => {
      selectPostType('found');
      navigateTo('screen-create');
      setWizardStep(1);
    });

    dom.linkViewAllMatches.addEventListener('click', () => {
      navigateTo('screen-matching', { title: 'รายการที่อาจตรงกัน' });
    });

    dom.linkViewAllSearch.addEventListener('click', () => {
      navigateTo('screen-search');
    });

    // Home Quick Filter Chips
    dom.homeFilterChips.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        dom.homeFilterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.getAttribute('data-filter');
        renderHomeScreen(filter);
      });
    });

    // 4. Search Filter Actions
    dom.btnApplyFilter.addEventListener('click', renderSearchScreen);
    dom.searchKeyword.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') renderSearchScreen();
    });
    dom.btnClearFilter.addEventListener('click', () => {
      dom.searchKeyword.value = '';
      dom.filterCategory.value = 'ทั้งหมด';
      dom.filterLocation.value = 'ทั้งหมด';
      dom.filterDate.value = '';
      dom.filterStatus.value = 'ทั้งหมด';
      renderSearchScreen();
    });

    // 5. Wizard Form Step 1
    dom.selectTypeLost.addEventListener('click', () => selectPostType('lost'));
    dom.selectTypeFound.addEventListener('click', () => selectPostType('found'));

    dom.btnWizardNext1.addEventListener('click', () => {
      state.createFormData.title = dom.createTitle.value;
      state.createFormData.category = dom.createCategory.value;

      const validation = FormValidator.validateStep1(state.createFormData);

      if (!validation.isValid) {
        if (validation.errors.type) {
          dom.postTypeErrorFeedback.textContent = validation.errors.type;
          dom.postTypeErrorFeedback.style.display = 'block';
        }
        if (validation.errors.title) {
          FormValidator.showError(dom.createTitle, validation.errors.title);
        } else {
          FormValidator.clearError(dom.createTitle);
        }
        if (validation.errors.category) {
          FormValidator.showError(dom.createCategory, validation.errors.category);
        } else {
          FormValidator.clearError(dom.createCategory);
        }
        return;
      }

      FormValidator.clearError(dom.createTitle);
      FormValidator.clearError(dom.createCategory);
      setWizardStep(2);
    });

    // 6. Wizard Form Step 2
    dom.imageUploadDropzone.addEventListener('click', () => dom.createImageInput.click());
    dom.createImageInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (event) => {
          dom.imagePreview.src = event.target.result;
          dom.imagePreview.style.display = 'block';
          dom.imageUploadPrompt.style.display = 'none';
          state.createFormData.image = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    dom.btnWizardBack2.addEventListener('click', () => setWizardStep(1));

    dom.btnWizardNext2.addEventListener('click', () => {
      state.createFormData.color = dom.createColor.value;
      state.createFormData.location = dom.createLocation.value;
      state.createFormData.specificLocation = dom.createSpecificLocation.value;
      state.createFormData.date = dom.createDate.value;
      state.createFormData.time = dom.createTime.value;
      state.createFormData.description = dom.createDescription.value;

      const validation = FormValidator.validateStep2(state.createFormData);

      if (!validation.isValid) {
        if (validation.errors.location) {
          FormValidator.showError(dom.createLocation, validation.errors.location);
        } else {
          FormValidator.clearError(dom.createLocation);
        }
        if (validation.errors.date) {
          FormValidator.showError(dom.createDate, validation.errors.date);
        } else {
          FormValidator.clearError(dom.createDate);
        }
        if (validation.errors.description) {
          FormValidator.showError(dom.createDescription, validation.errors.description);
        } else {
          FormValidator.clearError(dom.createDescription);
        }
        return;
      }

      FormValidator.clearError(dom.createLocation);
      FormValidator.clearError(dom.createDate);
      FormValidator.clearError(dom.createDescription);

      // Populate Step 3 Review Card
      dom.reviewType.textContent = state.createFormData.type === 'lost' ? '🔴 แจ้งของหาย' : '🟢 แจ้งพบของ';
      dom.reviewTitle.textContent = state.createFormData.title;
      dom.reviewCategory.textContent = state.createFormData.category;
      dom.reviewColor.textContent = state.createFormData.color || '-';
      dom.reviewLocation.textContent = `${state.createFormData.location} ${state.createFormData.specificLocation ? '(' + state.createFormData.specificLocation + ')' : ''}`;
      dom.reviewDateTime.textContent = `${state.createFormData.date} เวลา ${state.createFormData.time || '12:00'} น.`;
      dom.reviewDescription.textContent = state.createFormData.description;

      if (state.createFormData.image) {
        dom.reviewImage.src = state.createFormData.image;
        dom.reviewImageContainer.style.display = 'block';
      } else {
        dom.reviewImageContainer.style.display = 'none';
      }

      setWizardStep(3);
    });

    // 7. Wizard Form Step 3
    dom.btnWizardEdit3.addEventListener('click', () => setWizardStep(1));

    // Submit Post: ซิงค์ค่าประเภทประกาศไปยัง hidden input แล้วปล่อยให้ <form> ส่งแบบ POST ไปยัง process_post.php
    dom.btnWizardSubmit.addEventListener('click', () => {
      const typeInput = document.getElementById('createTypeInput');
      if (typeInput && !typeInput.value && state.createFormData.type) {
        typeInput.value = state.createFormData.type;
      }
    });

    // 8. Chat View Listeners
    dom.btnChatSend.addEventListener('click', sendChatMessage);
    dom.chatInputText.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });
    dom.btnChatGoVerify.addEventListener('click', () => {
      navigateTo('screen-verify', { title: 'ยืนยันความเป็นเจ้าของ' });
    });
    dom.btnChatViewItem.addEventListener('click', () => {
      if (state.activeChatItem) openItemDetail(state.activeChatItem.id);
    });

    // 9. Profile Screen Links
    dom.menuMyPosts.addEventListener('click', () => {
      dom.filterStatus.value = 'ทั้งหมด';
      navigateTo('screen-search');
      dom.searchResultCount.textContent = 'ประกาศของฉัน (2 รายการจำลอง)';
      const myItems = state.items.filter(i => state.currentUser.myPostIds.includes(i.id));
      dom.searchResultList.innerHTML = myItems.map(createItemCardHTML).join('');
      attachCardClickListeners();
    });
    dom.menuChats.addEventListener('click', () => navigateTo('screen-chat'));
    dom.menuNotifs.addEventListener('click', () => navigateTo('screen-notifications'));

    // 10. Mark Notifications as Read
    dom.btnMarkAllNotifsRead.addEventListener('click', () => {
      state.notifications.forEach(n => n.unread = false);
      renderNotificationsScreen();
      showToast('ทำเครื่องหมายว่าอ่านทุกรายการแล้ว');
    });
  }

  // =========================================================================
  // Initialization Routine
  // =========================================================================
  function init() {
    initSearchFilters();
    initWizardOptions();
    initOwnershipVerification();
    initLoginModal();
    setupEventListeners();

    // Initial Screen Load
    navigateTo('screen-home');
  }

  init();
});
