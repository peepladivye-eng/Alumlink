// Alumni Mentorship Platform - Application Engine

// Global State
const state = {
  mentors: [],
  bookings: [],
  posts: [],
  activeThreadId: null,
  activeView: 'explore',
  activeDashboardTab: 'bookings'
};

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  initData();
  initRouter();
  initEventListeners();
  renderActiveView();
  showToast('Welcome back, John Doe!', 'success');
});

// STATE MANAGEMENT
function initData() {
  // Load or initialize mentors
  const storedMentors = localStorage.getItem('alumni_mentors');
  if (storedMentors) {
    state.mentors = JSON.parse(storedMentors);
  } else {
    state.mentors = [...DEFAULT_MENTORS];
    saveToStorage('alumni_mentors', state.mentors);
  }

  // Load or initialize bookings
  const storedBookings = localStorage.getItem('alumni_bookings');
  if (storedBookings) {
    state.bookings = JSON.parse(storedBookings);
  } else {
    state.bookings = [...DEFAULT_BOOKINGS];
    saveToStorage('alumni_bookings', state.bookings);
  }

  // Load or initialize forum posts
  const storedPosts = localStorage.getItem('alumni_posts');
  if (storedPosts) {
    state.posts = JSON.parse(storedPosts);
  } else {
    state.posts = [...DEFAULT_POSTS];
    saveToStorage('alumni_posts', state.posts);
  }
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ROUTER
function initRouter() {
  const handleRouteChange = () => {
    const hash = window.location.hash || '#explore';
    const viewName = hash.replace('#', '');
    
    // Validate viewName
    const validViews = ['explore', 'forum', 'dashboard'];
    if (!validViews.includes(viewName)) return;

    state.activeView = viewName;
    
    // Update sidebar navigation active styling
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.getAttribute('data-view') === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Toggle view elements
    document.querySelectorAll('.view-container').forEach(view => {
      if (view.id === `${viewName}-view`) {
        view.classList.add('active-view');
      } else {
        view.classList.remove('active-view');
      }
    });

    renderActiveView();
  };

  window.addEventListener('hashchange', handleRouteChange);
  // Trigger on initial load
  handleRouteChange();
}

function renderActiveView() {
  if (state.activeView === 'explore') {
    renderMentors();
  } else if (state.activeView === 'forum') {
    renderForum();
  } else if (state.activeView === 'dashboard') {
    renderDashboard();
  }
}

// EVENT LISTENERS
function initEventListeners() {
  // Navigation sidebar clicks (for mobile fallback or standard routing)
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const view = item.getAttribute('data-view');
      window.location.hash = `#${view}`;
    });
  });

  // Explore filters
  const mentorSearch = document.getElementById('mentor-search');
  if (mentorSearch) {
    mentorSearch.addEventListener('input', renderMentors);
  }
  const mentorFilterDomain = document.getElementById('mentor-filter-domain');
  if (mentorFilterDomain) {
    mentorFilterDomain.addEventListener('change', renderMentors);
  }

  // Forum filters
  const forumSearch = document.getElementById('forum-search');
  if (forumSearch) {
    forumSearch.addEventListener('input', renderForum);
  }
  const forumFilterCategory = document.getElementById('forum-filter-category');
  if (forumFilterCategory) {
    forumFilterCategory.addEventListener('change', renderForum);
  }

  // Dashboard Tabs
  document.querySelectorAll('.dashboard-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active-tab'));
      tab.classList.add('active-tab');
      
      const section = tab.getAttribute('data-section');
      state.activeDashboardTab = section;
      
      document.querySelectorAll('.dashboard-section').forEach(sec => {
        sec.classList.remove('active-section');
      });
      document.getElementById(`section-${section}`).classList.add('active-section');
      
      renderDashboardContent();
    });
  });

  // Modal Triggers: Booking Modal Cancel/Close
  document.getElementById('btn-close-booking-modal').addEventListener('click', () => toggleModal('booking-modal', false));
  document.getElementById('btn-cancel-booking').addEventListener('click', () => toggleModal('booking-modal', false));
  
  // Modal Triggers: Mentor Modal Cancel/Close
  document.getElementById('btn-close-mentor-modal').addEventListener('click', () => toggleModal('mentor-modal', false));
  document.getElementById('btn-cancel-mentor').addEventListener('click', () => toggleModal('mentor-modal', false));
  
  // Modal Triggers: Forum Modal Open/Cancel/Close
  document.getElementById('btn-create-post').addEventListener('click', () => {
    document.getElementById('forum-form').reset();
    toggleModal('forum-modal', true);
  });
  document.getElementById('btn-close-forum-modal').addEventListener('click', () => toggleModal('forum-modal', false));
  document.getElementById('btn-cancel-forum').addEventListener('click', () => toggleModal('forum-modal', false));

  // Dashboard Add Mentor Trigger
  document.getElementById('btn-dashboard-add-mentor').addEventListener('click', () => {
    openMentorModal();
  });

  // Form Submissions
  document.getElementById('booking-form').addEventListener('submit', handleBookingSubmit);
  document.getElementById('mentor-form').addEventListener('submit', handleMentorSubmit);
  document.getElementById('forum-form').addEventListener('submit', handleForumSubmit);
}

// MODAL TOGGLER
function toggleModal(modalId, show) {
  const modal = document.getElementById(modalId);
  if (show) {
    modal.classList.add('active-modal');
  } else {
    modal.classList.remove('active-modal');
  }
}

// TOAST NOTIFICATIONS
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  if (type === 'success') {
    icon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
  } else if (type === 'error') {
    icon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  }

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;
  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s reverse forwards';
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4000);
}

// ----------------------------------------------------
// 1. MENTOR PROFILES (EXPLORE VIEW)
// ----------------------------------------------------
function renderMentors() {
  const grid = document.getElementById('mentors-grid');
  const searchVal = document.getElementById('mentor-search').value.toLowerCase();
  const domainVal = document.getElementById('mentor-filter-domain').value;

  grid.innerHTML = '';

  const filtered = state.mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchVal) ||
                          mentor.company.toLowerCase().includes(searchVal) ||
                          mentor.title.toLowerCase().includes(searchVal) ||
                          mentor.skills.some(skill => skill.toLowerCase().includes(searchVal));
    const matchesDomain = domainVal === 'all' || mentor.domain === domainVal;
    return matchesSearch && matchesDomain;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1.5rem; color: var(--text-muted);">
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none" style="margin-bottom: 1rem;"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        <h3>No mentors found</h3>
        <p style="margin-top: 0.5rem;">Try adjusting your search queries or selecting a different domain category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(mentor => {
    const card = document.createElement('div');
    card.className = 'mentor-card';
    
    // Skills markup
    const skillsMarkup = mentor.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
    
    // Availability markup
    const availabilityMarkup = mentor.availability.map(slot => `
      <div class="mentor-availability-slot">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        <span>${slot}</span>
      </div>
    `).join('');

    // Initials for avatar
    const initials = mentor.name.split(' ').map(n => n[0]).join('');

    card.innerHTML = `
      <div class="mentor-card-header">
        <div class="mentor-card-avatar" style="background-color: ${mentor.avatarColor || 'var(--accent-primary)'}">
          ${initials}
        </div>
        <div class="mentor-meta-info">
          <h3 class="mentor-name">${mentor.name}</h3>
          <span class="mentor-title">${mentor.title}</span>
          <span class="mentor-company-badge">${mentor.company}</span>
        </div>
      </div>
      
      <div class="mentor-stats-row">
        <div class="mentor-stat">
          <svg class="star-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <strong>${mentor.rating.toFixed(1)}</strong> (${mentor.reviewsCount} reviews)
        </div>
        <div class="mentor-stat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          <span>${mentor.experience} yrs exp</span>
        </div>
      </div>

      <p class="mentor-bio">${mentor.bio}</p>
      
      <div class="mentor-skills">
        ${skillsMarkup}
      </div>

      <div class="mentor-availability-list">
        <h4 class="mentor-availability-title">Availability</h4>
        ${availabilityMarkup}
      </div>

      <button class="btn btn-primary" onclick="openBookingModal('${mentor.id}')" style="margin-top: auto; width: 100%;">
        Book Session
      </button>
    `;
    grid.appendChild(card);
  });
}

// ----------------------------------------------------
// 2. BOOKINGS MANAGEMENT
// ----------------------------------------------------
window.openBookingModal = function(mentorId) {
  const mentor = state.mentors.find(m => m.id === mentorId);
  if (!mentor) return;

  document.getElementById('booking-mentor-id').value = mentor.id;
  document.getElementById('booking-mentor-name').value = `${mentor.name} (${mentor.title} at ${mentor.company})`;
  
  // Set default student fields if they aren't saved
  document.getElementById('booking-student-name').value = 'John Doe';
  document.getElementById('booking-student-email').value = 'john.doe@university.edu';
  
  // Populate time slot dropdown
  const timeSelect = document.getElementById('booking-time-slot');
  timeSelect.innerHTML = '';
  mentor.availability.forEach(slot => {
    const opt = document.createElement('option');
    opt.value = slot;
    opt.textContent = slot;
    timeSelect.appendChild(opt);
  });

  // Set min date to tomorrow
  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().split('T')[0];
  document.getElementById('booking-date').min = minDate;
  document.getElementById('booking-date').value = minDate;

  toggleModal('booking-modal', true);
};

function handleBookingSubmit(e) {
  e.preventDefault();
  
  const mentorId = document.getElementById('booking-mentor-id').value;
  const mentor = state.mentors.find(m => m.id === mentorId);
  if (!mentor) return;

  const studentName = document.getElementById('booking-student-name').value.trim();
  const studentEmail = document.getElementById('booking-student-email').value.trim();
  const sessionDate = document.getElementById('booking-date').value;
  const sessionTime = document.getElementById('booking-time-slot').value;
  const message = document.getElementById('booking-message').value.trim();

  const newBooking = {
    id: 'b_' + Date.now(),
    mentorId: mentorId,
    mentorName: mentor.name,
    studentName: studentName,
    studentEmail: studentEmail,
    sessionDate: sessionDate,
    sessionTime: sessionTime,
    message: message,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  state.bookings.push(newBooking);
  saveToStorage('alumni_bookings', state.bookings);
  
  toggleModal('booking-modal', false);
  document.getElementById('booking-form').reset();
  showToast('Booking request sent successfully!', 'success');
  
  // Refresh page/dashboard stats
  renderActiveView();
}

// Approve / Reject Bookings
window.updateBookingStatus = function(bookingId, newStatus) {
  const bookingIndex = state.bookings.findIndex(b => b.id === bookingId);
  if (bookingIndex === -1) return;

  state.bookings[bookingIndex].status = newStatus;
  saveToStorage('alumni_bookings', state.bookings);
  
  let toastMsg = `Session request ${newStatus.toLowerCase()}!`;
  let toastType = 'success';
  if (newStatus === 'Rejected') {
    toastMsg = 'Session request declined.';
    toastType = 'error';
  } else if (newStatus === 'Cancelled') {
    toastMsg = 'Session request cancelled.';
    toastType = 'info';
  }

  showToast(toastMsg, toastType);
  renderDashboard();
};

// ----------------------------------------------------
// 3. OPEN DISCUSSION FORUM
// ----------------------------------------------------
function renderForum() {
  const searchVal = document.getElementById('forum-search').value.toLowerCase();
  const categoryVal = document.getElementById('forum-filter-category').value;
  const feed = document.getElementById('forum-posts-feed');

  feed.innerHTML = '';

  const filtered = state.posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchVal) ||
                          post.content.toLowerCase().includes(searchVal) ||
                          post.author.toLowerCase().includes(searchVal);
    const matchesCategory = categoryVal === 'all' || post.category === categoryVal;
    return matchesSearch && matchesCategory;
  });

  // Sort by date (newest first)
  filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (filtered.length === 0) {
    feed.innerHTML = `
      <div class="section-empty-state">
        <svg viewBox="0 0 24 24" stroke="currentColor" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        <h3>No discussion threads found</h3>
        <p>Start a new conversation by clicking the "Create Post" button above.</p>
      </div>
    `;
    
    // Reset thread detail if active list is empty
    document.getElementById('thread-empty-state').style.display = 'flex';
    document.getElementById('thread-active-state').style.display = 'none';
    state.activeThreadId = null;
    return;
  }

  filtered.forEach(post => {
    const card = document.createElement('div');
    card.className = `forum-card ${state.activeThreadId === post.id ? 'active-thread' : ''}`;
    
    const initials = post.author.split(' ').map(n => n[0]).join('');
    const commentsCount = post.comments ? post.comments.length : 0;
    
    const roleClass = post.authorRole === 'Student' ? 'author-role-student' : 'author-role-alumni';
    const roleLabel = post.authorRole;

    card.innerHTML = `
      <div class="forum-meta-row">
        <div class="forum-author-info">
          <div class="forum-author-avatar">${initials}</div>
          <span class="forum-author-name">${post.author}</span>
          <span class="author-role-badge ${roleClass}">${roleLabel}</span>
        </div>
        <span class="forum-time">${formatRelativeTime(post.createdAt)}</span>
      </div>
      
      <h3 class="forum-card-title">${post.title}</h3>
      <p class="forum-card-body">${post.content}</p>
      
      <div class="forum-actions-row">
        <span class="forum-tag">${post.category}</span>
        
        <button class="forum-action-btn ${post.upvotedByUser ? 'upvoted' : ''}" onclick="toggleUpvote(event, '${post.id}')">
          <svg viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
          <span>${post.upvotes}</span>
        </button>
        
        <div class="forum-action-btn">
          <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>${commentsCount} replies</span>
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      // Prevent selection trigger on upvote buttons
      if (e.target.closest('.forum-action-btn') && e.target.closest('.forum-action-btn').onclick) {
        return;
      }
      selectThread(post.id);
    });

    feed.appendChild(card);
  });

  // If there's an active thread, render it, or automatically select the first one if screen is wide
  if (state.activeThreadId) {
    renderActiveThread();
  } else if (filtered.length > 0 && window.innerWidth >= 992) {
    // Auto select first post on load for desktop view
    selectThread(filtered[0].id);
  } else {
    document.getElementById('thread-empty-state').style.display = 'flex';
    document.getElementById('thread-active-state').style.display = 'none';
  }
}

function selectThread(threadId) {
  state.activeThreadId = threadId;
  
  // Highlight active card
  document.querySelectorAll('.forum-card').forEach(card => card.classList.remove('active-thread'));
  renderForum(); // Will trigger highlight and render right column
}

window.toggleUpvote = function(event, threadId) {
  event.stopPropagation();
  const postIndex = state.posts.findIndex(p => p.id === threadId);
  if (postIndex === -1) return;

  const post = state.posts[postIndex];
  if (post.upvotedByUser) {
    post.upvotes -= 1;
    post.upvotedByUser = false;
  } else {
    post.upvotes += 1;
    post.upvotedByUser = true;
  }

  saveToStorage('alumni_posts', state.posts);
  renderForum();
};

function renderActiveThread() {
  const activeState = document.getElementById('thread-active-state');
  const emptyState = document.getElementById('thread-empty-state');
  
  const post = state.posts.find(p => p.id === state.activeThreadId);
  if (!post) {
    emptyState.style.display = 'flex';
    activeState.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  activeState.style.display = 'flex';

  const initials = post.author.split(' ').map(n => n[0]).join('');
  const commentsMarkup = (post.comments || []).map(comment => {
    const cInitials = comment.author.split(' ').map(n => n[0]).join('');
    const cRoleClass = comment.authorRole && comment.authorRole.includes('Alumni') ? 'author-role-alumni' : 'author-role-student';
    return `
      <div class="comment-card">
        <div class="comment-header">
          <div class="forum-author-info">
            <div class="forum-author-avatar" style="width: 24px; height: 24px; font-size: 0.65rem;">${cInitials}</div>
            <span class="forum-author-name" style="font-size: 0.8rem;">${comment.author}</span>
            <span class="author-role-badge ${cRoleClass}" style="font-size: 0.65rem; padding: 0.05rem 0.3rem;">${comment.authorRole || 'Student'}</span>
          </div>
          <span class="forum-time" style="font-size: 0.75rem;">${formatRelativeTime(comment.createdAt)}</span>
        </div>
        <p class="comment-body">${comment.content}</p>
      </div>
    `;
  }).join('');

  activeState.innerHTML = `
    <!-- Top Meta -->
    <div class="thread-detail-header">
      <div class="forum-meta-row">
        <div class="forum-author-info">
          <div class="forum-author-avatar">${initials}</div>
          <span class="forum-author-name">${post.author}</span>
          <span class="author-role-badge ${post.authorRole === 'Student' ? 'author-role-student' : 'author-role-alumni'}">${post.authorRole}</span>
        </div>
        <span class="forum-time">${formatRelativeTime(post.createdAt)}</span>
      </div>
      <h2 class="thread-detail-title">${post.title}</h2>
    </div>

    <!-- Scrollable post content and comments -->
    <div style="flex-grow: 1; overflow-y: auto; margin-bottom: 1rem; padding-right: 0.25rem;">
      <p class="thread-detail-body">${post.content}</p>
      
      <h4 class="comments-title">Replies (${post.comments ? post.comments.length : 0})</h4>
      <div class="thread-comments-area">
        ${commentsMarkup || '<p style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 1.5rem 0;">No replies yet. Be the first to answer!</p>'}
      </div>
    </div>

    <!-- Reply Box -->
    <form class="comment-reply-form" onsubmit="handleCommentSubmit(event, '${post.id}')">
      <div class="comment-input-row">
        <input type="text" id="comment-reply-text" class="form-input" placeholder="Type your reply here..." required style="border-radius: var(--radius-md);">
        <button type="submit" class="btn btn-primary" style="flex-shrink: 0; padding: 0.65rem 1rem;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </form>
  `;
}

window.handleCommentSubmit = function(e, postId) {
  e.preventDefault();
  const input = document.getElementById('comment-reply-text');
  const text = input.value.trim();
  if (!text) return;

  const postIndex = state.posts.findIndex(p => p.id === postId);
  if (postIndex === -1) return;

  const newComment = {
    id: 'c_' + Date.now(),
    author: 'John Doe',
    authorRole: 'Student',
    content: text,
    createdAt: new Date().toISOString()
  };

  if (!state.posts[postIndex].comments) {
    state.posts[postIndex].comments = [];
  }

  state.posts[postIndex].comments.push(newComment);
  saveToStorage('alumni_posts', state.posts);
  
  input.value = '';
  showToast('Reply submitted successfully!', 'success');
  renderForum();
};

function handleForumSubmit(e) {
  e.preventDefault();
  
  const title = document.getElementById('forum-title').value.trim();
  const category = document.getElementById('forum-category').value;
  const author = document.getElementById('forum-author').value.trim();
  const authorRole = document.getElementById('forum-author-role').value;
  const content = document.getElementById('forum-content').value.trim();

  const newPost = {
    id: 'p_' + Date.now(),
    title: title,
    content: content,
    category: category,
    author: author,
    authorRole: authorRole,
    createdAt: new Date().toISOString(),
    upvotes: 0,
    upvotedByUser: false,
    comments: []
  };

  state.posts.push(newPost);
  saveToStorage('alumni_posts', state.posts);

  toggleModal('forum-modal', false);
  document.getElementById('forum-form').reset();
  showToast('Discussion thread created!', 'success');

  state.activeThreadId = newPost.id;
  renderForum();
}

// Helper: Format Time ago
function formatRelativeTime(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

// ----------------------------------------------------
// 4. ADMIN DASHBOARD VIEW
// ----------------------------------------------------
function renderDashboard() {
  // Update stats counters
  document.getElementById('stats-total-mentors').textContent = state.mentors.length;
  document.getElementById('stats-total-bookings').textContent = state.bookings.length;
  
  const approvedCount = state.bookings.filter(b => b.status === 'Approved').length;
  document.getElementById('stats-approved-bookings').textContent = approvedCount;
  
  document.getElementById('stats-total-posts').textContent = state.posts.length;

  renderDashboardContent();
}

function renderDashboardContent() {
  if (state.activeDashboardTab === 'bookings') {
    renderBookingsTable();
  } else if (state.activeDashboardTab === 'mentors') {
    renderMentorsTable();
  }
}

function renderBookingsTable() {
  const tbody = document.getElementById('dashboard-bookings-tbody');
  tbody.innerHTML = '';

  if (state.bookings.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="section-empty-state">
          <svg viewBox="0 0 24 24" stroke="currentColor" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <h3>No bookings requests</h3>
          <p>Bookings made by students will show up here for management.</p>
        </td>
      </tr>
    `;
    return;
  }

  // Sort bookings: pending first, then date descending
  const sortedBookings = [...state.bookings].sort((a, b) => {
    if (a.status === 'Pending' && b.status !== 'Pending') return -1;
    if (a.status !== 'Pending' && b.status === 'Pending') return 1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  sortedBookings.forEach(booking => {
    const tr = document.createElement('tr');
    
    // Status Badge
    let statusClass = 'status-pending';
    if (booking.status === 'Approved') statusClass = 'status-approved';
    if (booking.status === 'Rejected') statusClass = 'status-rejected';
    if (booking.status === 'Cancelled') statusClass = 'status-cancelled';

    // Actions Button logic
    let actionsMarkup = '<span style="color: var(--text-muted); font-size: 0.85rem;">None</span>';
    if (booking.status === 'Pending') {
      actionsMarkup = `
        <div class="action-buttons-cell">
          <button class="btn btn-success btn-sm" onclick="updateBookingStatus('${booking.id}', 'Approved')">Approve</button>
          <button class="btn btn-danger btn-sm" onclick="updateBookingStatus('${booking.id}', 'Rejected')">Reject</button>
        </div>
      `;
    } else if (booking.status === 'Approved') {
      actionsMarkup = `
        <div class="action-buttons-cell">
          <button class="btn btn-secondary btn-sm" onclick="updateBookingStatus('${booking.id}', 'Cancelled')">Cancel</button>
        </div>
      `;
    }

    tr.innerHTML = `
      <td>
        <div class="booking-student-info">
          <strong>${booking.studentName}</strong>
          <span class="booking-student-email">${booking.studentEmail}</span>
        </div>
      </td>
      <td>
        <div style="font-weight: 500;">${formatDateString(booking.sessionDate)}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem;">${booking.sessionTime}</div>
      </td>
      <td>
        <span style="font-weight: 500;">${booking.mentorName}</span>
      </td>
      <td>
        <p style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.85rem;" title="${booking.message}">
          ${booking.message}
        </p>
      </td>
      <td>
        <span class="status-badge ${statusClass}">${booking.status}</span>
      </td>
      <td>
        ${actionsMarkup}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderMentorsTable() {
  const tbody = document.getElementById('dashboard-mentors-tbody');
  tbody.innerHTML = '';

  if (state.mentors.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="section-empty-state">
          <svg viewBox="0 0 24 24" stroke="currentColor" fill="none"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          <h3>No mentors registered</h3>
          <p>Register new alumni mentors to display on the platform.</p>
        </td>
      </tr>
    `;
    return;
  }

  state.mentors.forEach(mentor => {
    const tr = document.createElement('tr');
    
    // Skills tags
    const skillsList = mentor.skills.slice(0, 3).map(s => `<span class="skill-tag" style="font-size: 0.7rem; padding: 0.1rem 0.4rem;">${s}</span>`).join(' ');
    
    // Availability summary
    const availList = mentor.availability.map(slot => `<div style="font-size: 0.75rem; white-space: nowrap;">${slot}</div>`).join('');

    tr.innerHTML = `
      <td>
        <div style="display: flex; gap: 0.75rem; align-items: center;">
          <div class="forum-author-avatar" style="background-color: ${mentor.avatarColor || 'var(--accent-primary)'}; width: 32px; height: 32px; font-size: 0.8rem; border-radius: var(--radius-sm)">
            ${mentor.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <strong style="display: block;">${mentor.name}</strong>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${mentor.title} at ${mentor.company}</span>
          </div>
        </div>
      </td>
      <td>
        <span style="font-size: 0.85rem; font-weight: 500;">${mentor.domain}</span>
      </td>
      <td>
        <strong>${mentor.experience} yrs</strong>
      </td>
      <td>
        <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
          ${skillsList}
          ${mentor.skills.length > 3 ? `<span style="font-size: 0.7rem; color: var(--text-muted);">+${mentor.skills.length - 3}</span>` : ''}
        </div>
      </td>
      <td>
        ${availList}
      </td>
      <td>
        <div class="action-buttons-cell">
          <button class="btn btn-secondary btn-sm" onclick="openMentorModal('${mentor.id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteMentor('${mentor.id}')">Delete</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Date formatter helper
function formatDateString(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

// ----------------------------------------------------
// 5. ADD / EDIT & DELETE MENTOR
// ----------------------------------------------------
window.openMentorModal = function(mentorId = null) {
  const modalTitle = document.getElementById('mentor-modal-title');
  const submitBtn = document.getElementById('btn-submit-mentor');
  const form = document.getElementById('mentor-form');
  
  form.reset();

  if (mentorId) {
    // EDIT MODE
    const mentor = state.mentors.find(m => m.id === mentorId);
    if (!mentor) return;

    modalTitle.textContent = 'Edit Alumni Mentor';
    submitBtn.textContent = 'Save Changes';
    
    document.getElementById('mentor-edit-id').value = mentor.id;
    document.getElementById('mentor-name').value = mentor.name;
    document.getElementById('mentor-title').value = mentor.title;
    document.getElementById('mentor-company').value = mentor.company;
    document.getElementById('mentor-domain').value = mentor.domain;
    document.getElementById('mentor-experience').value = mentor.experience;
    document.getElementById('mentor-bio').value = mentor.bio;
    document.getElementById('mentor-skills').value = mentor.skills.join(', ');
    document.getElementById('mentor-availability').value = mentor.availability.join('\n');
  } else {
    // ADD MODE
    modalTitle.textContent = 'Add Alumni Mentor';
    submitBtn.textContent = 'Add Mentor';
    document.getElementById('mentor-edit-id').value = '';
  }

  toggleModal('mentor-modal', true);
};

function handleMentorSubmit(e) {
  e.preventDefault();
  
  const mentorId = document.getElementById('mentor-edit-id').value;
  const name = document.getElementById('mentor-name').value.trim();
  const title = document.getElementById('mentor-title').value.trim();
  const company = document.getElementById('mentor-company').value.trim();
  const domain = document.getElementById('mentor-domain').value;
  const experience = parseInt(document.getElementById('mentor-experience').value);
  const bio = document.getElementById('mentor-bio').value.trim();
  
  const skillsInput = document.getElementById('mentor-skills').value;
  const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s.length > 0);
  
  const availabilityInput = document.getElementById('mentor-availability').value;
  const availability = availabilityInput.split('\n').map(s => s.trim()).filter(s => s.length > 0);

  if (mentorId) {
    // Update existing mentor
    const index = state.mentors.findIndex(m => m.id === mentorId);
    if (index !== -1) {
      state.mentors[index] = {
        ...state.mentors[index],
        name,
        title,
        company,
        domain,
        experience,
        bio,
        skills,
        availability
      };
      showToast('Mentor profile updated successfully!', 'success');
    }
  } else {
    // Create new mentor
    const avatarColors = ['#4f46e5', '#ec4899', '#10b981', '#f59e0b', '#06b6d4', '#8b5cf6'];
    const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const newMentor = {
      id: 'm_' + Date.now(),
      name,
      title,
      company,
      domain,
      experience,
      bio,
      skills,
      availability,
      rating: 5.0, // Initial perfect rating
      reviewsCount: 0,
      avatarColor: randomColor
    };

    state.mentors.push(newMentor);
    showToast('New mentor registered successfully!', 'success');
  }

  saveToStorage('alumni_mentors', state.mentors);
  toggleModal('mentor-modal', false);
  
  renderActiveView();
}

window.deleteMentor = function(mentorId) {
  if (!confirm('Are you sure you want to remove this mentor profile? This will not remove past session history, but students will no longer be able to book them.')) {
    return;
  }

  const index = state.mentors.findIndex(m => m.id === mentorId);
  if (index === -1) return;

  state.mentors.splice(index, 1);
  saveToStorage('alumni_mentors', state.mentors);
  
  showToast('Mentor profile removed.', 'info');
  renderDashboard();
};
