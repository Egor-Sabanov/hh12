;(function () {
	'use strict'

	// ---------- ДАННЫЕ ----------
	const streamsData = [
		{
			id: 1,
			title: 'Битва на выживание',
			streamer: 'Maximus',
			viewers: 324,
			genre: 'Шутер',
			avatar: 'M',
			img: 'https://picsum.photos/seed/1/400/225',
		},
		{
			id: 2,
			title: 'Новый патч WoW',
			streamer: 'Lena_Game',
			viewers: 215,
			genre: 'RPG',
			avatar: 'L',
			img: 'https://picsum.photos/seed/2/400/225',
		},
		{
			id: 3,
			title: 'Стратегия выхода',
			streamer: 'Tactician',
			viewers: 87,
			genre: 'Стратегия',
			avatar: 'T',
			img: 'https://picsum.photos/seed/3/400/225',
		},
		{
			id: 4,
			title: 'Формула-1: Гран-при',
			streamer: 'RacerX',
			viewers: 156,
			genre: 'Гонки',
			avatar: 'R',
			img: 'https://picsum.photos/seed/4/400/225',
		},
		{
			id: 5,
			title: 'Прохождение хоррора',
			streamer: 'ScaryMary',
			viewers: 423,
			genre: 'Хоррор',
			avatar: 'S',
			img: 'https://picsum.photos/seed/5/400/225',
		},
		{
			id: 6,
			title: 'Киберспорт: финал',
			streamer: 'ProGamer',
			viewers: 1020,
			genre: 'Шутер',
			avatar: 'P',
			img: 'https://picsum.photos/seed/6/400/225',
		},
		{
			id: 7,
			title: 'RPG-марафон',
			streamer: 'DungeonMaster',
			viewers: 178,
			genre: 'RPG',
			avatar: 'D',
			img: 'https://picsum.photos/seed/7/400/225',
		},
		{
			id: 8,
			title: 'Симулятор фермы',
			streamer: 'FarmerJoe',
			viewers: 55,
			genre: 'Симулятор',
			avatar: 'F',
			img: 'https://picsum.photos/seed/8/400/225',
		},
	]

	const categories = [
		'Шутер',
		'RPG',
		'Стратегия',
		'Гонки',
		'Хоррор',
		'Симулятор',
		'Приключения',
		'Спорт',
	]

	const galleryImages = [
		{ src: 'https://picsum.photos/seed/a1/300/200', label: 'Битва' },
		{ src: 'https://picsum.photos/seed/a2/300/200', label: 'Магия' },
		{ src: 'https://picsum.photos/seed/a3/300/200', label: 'Гонка' },
		{ src: 'https://picsum.photos/seed/a4/300/200', label: 'Космос' },
		{ src: 'https://picsum.photos/seed/a5/300/200', label: 'Подземелье' },
		{ src: 'https://picsum.photos/seed/a6/300/200', label: 'Финал' },
	]

	// ---------- LOCALSTORAGE ----------
	let favorites = JSON.parse(localStorage.getItem('livecast_favorites')) || []
	let username = localStorage.getItem('livecast_username') || 'Гость'
	let avatarUrl = localStorage.getItem('livecast_avatar') || ''
	let notificationsEnabled = localStorage.getItem('livecast_notif') !== 'false'

	// ---------- DOM-ссылки ----------
	const grid = document.getElementById('streamsGrid')
	const filtersPanel = document.getElementById('genreFilters')
	const searchInput = document.getElementById('globalSearch')
	const countdownEl = document.getElementById('countdownTimer')
	const carousel = document.getElementById('carousel3d')
	const modal = document.getElementById('playerModal')
	const modalTitle = document.getElementById('modalTitle')
	const playerIframe = document.getElementById('playerIframe')
	const closeModal = document.getElementById('closeModal')
	const chatMessages = document.getElementById('chatMessages')
	const chatInput = document.getElementById('chatInput')
	const chatSendBtn = document.getElementById('chatSendBtn')
	const donateBtn = document.getElementById('donateBtn')
	const toastContainer = document.getElementById('toastContainer')
	const themeToggle = document.getElementById('themeToggle')
	const burgerBtn = document.getElementById('burgerBtn')
	const mobileNav = document.getElementById('mobileNav')
	const navOverlay = document.getElementById('navOverlay')
	const profileName = document.getElementById('profileName')
	const profileAvatarUrl = document.getElementById('profileAvatarUrl')
	const notifToggle = document.getElementById('notifToggle')
	const saveProfileBtn = document.getElementById('saveProfileBtn')
	const profileAvatar = document.getElementById('profileAvatar')
	const favoritesContainer = document.getElementById('favoritesContainer')
	const categoriesGrid = document.getElementById('categoriesGrid')

	// ---------- ОТРИСОВКА ФИЛЬТРОВ ----------
	function renderFilters() {
		const genres = [...new Set(streamsData.map(s => s.genre))]
		filtersPanel.innerHTML = genres
			.map(
				g => `
                    <label><input type="checkbox" class="genre-filter" value="${g}" checked> ${g}</label>
                `,
			)
			.join('')
		filtersPanel.querySelectorAll('.genre-filter').forEach(cb => {
			cb.addEventListener('change', renderStreams)
		})
	}
	renderFilters()

	// ---------- ОТРИСОВКА СТРИМОВ ----------
	function renderStreams() {
		const search = searchInput.value.toLowerCase().trim()
		const activeGenres = [
			...document.querySelectorAll('.genre-filter:checked'),
		].map(cb => cb.value)
		const filtered = streamsData.filter(s => {
			const matchGenre =
				activeGenres.length === 0 || activeGenres.includes(s.genre)
			const matchSearch =
				s.title.toLowerCase().includes(search) ||
				s.streamer.toLowerCase().includes(search)
			return matchGenre && matchSearch
		})
		if (filtered.length === 0) {
			grid.innerHTML = `<div class="empty-state"><i class="fas fa-frown"></i><p>Ничего не найдено</p></div>`
			return
		}
		grid.innerHTML = filtered
			.map(s => {
				const isFav = favorites.includes(s.id)
				return `
                        <div class="stream-card" data-id="${s.id}">
                            <div class="preview">
                                <img src="${s.img}" alt="${s.title}" loading="lazy">
                                <span class="live-badge">LIVE</span>
                                <span class="viewers"><i class="fas fa-eye"></i> ${s.viewers}</span>
                                <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${s.id}">
                                    <i class="fas fa-heart"></i>
                                </button>
                            </div>
                            <div class="info">
                                <div class="avatar">${s.avatar}</div>
                                <div class="meta">
                                    <h4>${s.title}</h4>
                                    <span>${s.streamer} • ${s.genre}</span>
                                </div>
                            </div>
                        </div>
                    `
			})
			.join('')

		// Обработчики кликов по карточкам и кнопкам избранного
		document.querySelectorAll('.stream-card').forEach(card => {
			card.addEventListener('click', function (e) {
				if (e.target.closest('.favorite-btn')) return
				const id = parseInt(this.dataset.id)
				const stream = streamsData.find(s => s.id === id)
				if (stream) openPlayer(stream)
			})
		})
		document.querySelectorAll('.favorite-btn').forEach(btn => {
			btn.addEventListener('click', function (e) {
				e.stopPropagation()
				const id = parseInt(this.dataset.id)
				toggleFavorite(id)
			})
		})
	}
	renderStreams()

	// ---------- ПОИСК ----------
	searchInput.addEventListener('input', renderStreams)

	// ---------- ИЗБРАННОЕ ----------
	function toggleFavorite(id) {
		const idx = favorites.indexOf(id)
		if (idx > -1) {
			favorites.splice(idx, 1)
			showToast('Удалено из избранного', 'error')
		} else {
			favorites.push(id)
			showToast('Добавлено в избранное!', 'success')
		}
		localStorage.setItem('livecast_favorites', JSON.stringify(favorites))
		renderStreams()
		renderFavorites()
	}

	function renderFavorites() {
		const favStreams = streamsData.filter(s => favorites.includes(s.id))
		if (favStreams.length === 0) {
			favoritesContainer.innerHTML = `<div class="empty-state"><i class="fas fa-heart"></i><p>Нет избранных стримов</p></div>`
			return
		}
		favoritesContainer.innerHTML = `
                    <div class="streams-grid">
                        ${favStreams
													.map(
														s => `
                            <div class="stream-card" data-id="${s.id}">
                                <div class="preview">
                                    <img src="${s.img}" alt="${s.title}" loading="lazy">
                                    <span class="live-badge">LIVE</span>
                                    <span class="viewers"><i class="fas fa-eye"></i> ${s.viewers}</span>
                                    <button class="favorite-btn active" data-id="${s.id}"><i class="fas fa-heart"></i></button>
                                </div>
                                <div class="info">
                                    <div class="avatar">${s.avatar}</div>
                                    <div class="meta"><h4>${s.title}</h4><span>${s.streamer}</span></div>
                                </div>
                            </div>
                        `,
													)
													.join('')}
                    </div>
                `
		document
			.querySelectorAll('#favoritesContainer .favorite-btn')
			.forEach(btn => {
				btn.addEventListener('click', function (e) {
					e.stopPropagation()
					const id = parseInt(this.dataset.id)
					toggleFavorite(id)
				})
			})
		document
			.querySelectorAll('#favoritesContainer .stream-card')
			.forEach(card => {
				card.addEventListener('click', function () {
					const id = parseInt(this.dataset.id)
					const stream = streamsData.find(s => s.id === id)
					if (stream) openPlayer(stream)
				})
			})
	}
	renderFavorites()

	// ---------- КАТЕГОРИИ ----------
	function renderCategories() {
		categoriesGrid.innerHTML = categories
			.map(
				cat => `
                    <div class="category-card" data-category="${cat}">
                        <i class="fas fa-gamepad"></i>
                        <span>${cat}</span>
                    </div>
                `,
			)
			.join('')
		categoriesGrid.querySelectorAll('.category-card').forEach(card => {
			card.addEventListener('click', function () {
				const cat = this.dataset.category
				searchInput.value = ''
				document.querySelectorAll('.genre-filter').forEach(cb => {
					cb.checked = cb.value === cat
				})
				renderStreams()
				switchTab('home')
			})
		})
	}
	renderCategories()

	// ---------- 3D КАРУСЕЛЬ ----------
	let carouselAngle = 0
	const totalGal = galleryImages.length
	const angleStepGal = 360 / totalGal

	function renderCarousel() {
		carousel.innerHTML = galleryImages
			.map(
				(img, i) => `
                    <div class="carousel-item" style="transform: rotateY(${i * angleStepGal}deg) translateZ(220px);">
                        <img src="${img.src}" alt="${img.label}" loading="lazy">
                        <span>${img.label}</span>
                    </div>
                `,
			)
			.join('')
		carousel.style.transform = `rotateY(${carouselAngle}deg)`
	}
	renderCarousel()

	document.getElementById('prevGal').addEventListener('click', function () {
		carouselAngle -= angleStepGal
		carousel.style.transform = `rotateY(${carouselAngle}deg)`
	})
	document.getElementById('nextGal').addEventListener('click', function () {
		carouselAngle += angleStepGal
		carousel.style.transform = `rotateY(${carouselAngle}deg)`
	})

	// ---------- ПЛЕЕР (МОДАЛЬНОЕ ОКНО) ----------
	let currentStream = null

	function openPlayer(stream) {
		currentStream = stream
		modalTitle.textContent = stream.title
		// Вставляем демо-видео (можно заменить на реальный URL стрима)
		playerIframe.src = `https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`
		modal.classList.add('active')
		document.body.style.overflow = 'hidden'
		// Очищаем чат и добавляем приветствие
		chatMessages.innerHTML = `<div class="chat-message"><span class="user">Bot:</span> Добро пожаловать в чат стрима "${stream.title}"!</div>`
	}

	function closePlayer() {
		modal.classList.remove('active')
		playerIframe.src = ''
		document.body.style.overflow = ''
		currentStream = null
	}

	closeModal.addEventListener('click', closePlayer)
	modal.addEventListener('click', function (e) {
		if (e.target === this) closePlayer()
	})

	// ---------- ЧАТ ----------
	function addChatMessage(text, user = null) {
		const displayName = user || username || 'Аноним'
		const time = new Date().toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
		})
		const msg = document.createElement('div')
		msg.className = 'chat-message'
		msg.innerHTML = `<span class="user">${displayName}</span> <span>${text}</span> <span class="time">${time}</span>`
		chatMessages.appendChild(msg)
		chatMessages.scrollTop = chatMessages.scrollHeight
	}

	chatSendBtn.addEventListener('click', function () {
		const text = chatInput.value.trim()
		if (text) {
			addChatMessage(text)
			chatInput.value = ''
			// Имитация ответа бота
			if (notificationsEnabled) {
				setTimeout(() => {
					addChatMessage('Спасибо за сообщение!', 'Bot')
				}, 500)
			}
		}
	})

	chatInput.addEventListener('keydown', function (e) {
		if (e.key === 'Enter') chatSendBtn.click()
	})

	// ---------- ДОНАТ ----------
	donateBtn.addEventListener('click', function () {
		if (notificationsEnabled) {
			showToast('💎 Спасибо за поддержку!', 'success')
			addChatMessage('поддержал донатом! 💰', '⭐ Зритель')
		} else {
			showToast('Уведомления отключены, но донат принят!', 'info')
		}
	})

	// ---------- ТАЙМЕР ----------
	function updateCountdown() {
		const now = new Date()
		const target = new Date(now)
		target.setHours(20, 0, 0, 0)
		if (now > target) target.setDate(target.getDate() + 1)
		const diff = Math.floor((target - now) / 1000)
		if (diff <= 0) {
			countdownEl.textContent = '00:00:00'
			return
		}
		const h = String(Math.floor(diff / 3600)).padStart(2, '0')
		const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0')
		const s = String(diff % 60).padStart(2, '0')
		countdownEl.textContent = `${h}:${m}:${s}`
	}
	updateCountdown()
	setInterval(updateCountdown, 1000)

	// ---------- ТОСТЫ ----------
	function showToast(message, type = 'info') {
		const colors = {
			success: 'var(--success)',
			error: 'var(--danger)',
			info: 'var(--accent)',
		}
		const icon =
			type === 'success'
				? 'fa-check-circle'
				: type === 'error'
					? 'fa-exclamation-circle'
					: 'fa-info-circle'
		const toast = document.createElement('div')
		toast.className = `toast ${type}`
		toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`
		toast.style.borderLeftColor = colors[type] || 'var(--accent)'
		toastContainer.appendChild(toast)
		setTimeout(() => {
			toast.style.opacity = '0'
			toast.style.transform = 'translateX(40px)'
			setTimeout(() => toast.remove(), 300)
		}, 3000)
	}

	// ---------- ТЁМНАЯ ТЕМА ----------
	function toggleTheme() {
		document.body.classList.toggle('light-theme')
		const isLight = document.body.classList.contains('light-theme')
		themeToggle.innerHTML = isLight ? '☀️' : '🌙'
		localStorage.setItem('livecast_theme', isLight ? 'light' : 'dark')
	}
	if (localStorage.getItem('livecast_theme') === 'light') {
		document.body.classList.add('light-theme')
		themeToggle.innerHTML = '☀️'
	}
	themeToggle.addEventListener('click', toggleTheme)

	// ---------- БУРГЕР ----------
	burgerBtn.addEventListener('click', function () {
		this.classList.toggle('active')
		mobileNav.classList.toggle('active')
		navOverlay.classList.toggle('active')
	})
	navOverlay.addEventListener('click', function () {
		burgerBtn.classList.remove('active')
		mobileNav.classList.remove('active')
		this.classList.remove('active')
	})
	document.querySelectorAll('.mobile-nav a').forEach(link => {
		link.addEventListener('click', function () {
			burgerBtn.classList.remove('active')
			mobileNav.classList.remove('active')
			navOverlay.classList.remove('active')
		})
	})

	// ---------- ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ----------
	const tabs = {
		home: document.getElementById('tab-home'),
		categories: document.getElementById('tab-categories'),
		favorites: document.getElementById('tab-favorites'),
		profile: document.getElementById('tab-profile'),
		about: document.getElementById('tab-about'),
	}

	function switchTab(tabId) {
		Object.keys(tabs).forEach(key => {
			tabs[key].classList.toggle('active', key === tabId)
		})
		if (tabId === 'favorites') renderFavorites()
		if (tabId === 'profile') loadProfile()
		// Закрываем мобильное меню
		burgerBtn.classList.remove('active')
		mobileNav.classList.remove('active')
		navOverlay.classList.remove('active')
	}

	document.querySelectorAll('[data-tab]').forEach(link => {
		link.addEventListener('click', function (e) {
			e.preventDefault()
			const tab = this.dataset.tab
			if (tab) switchTab(tab)
		})
	})

	// ---------- ПРОФИЛЬ ----------
	function loadProfile() {
		profileName.value = username
		profileAvatarUrl.value = avatarUrl
		notifToggle.checked = notificationsEnabled
		if (avatarUrl) {
			profileAvatar.innerHTML = `<img src="${avatarUrl}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`
		} else {
			profileAvatar.innerHTML = `<i class="fas fa-user"></i>`
		}
	}
	loadProfile()

	saveProfileBtn.addEventListener('click', function () {
		const name = profileName.value.trim() || 'Гость'
		const avatar = profileAvatarUrl.value.trim()
		const notif = notifToggle.checked
		username = name
		avatarUrl = avatar
		notificationsEnabled = notif
		localStorage.setItem('livecast_username', name)
		localStorage.setItem('livecast_avatar', avatar)
		localStorage.setItem('livecast_notif', String(notif))
		loadProfile()
		showToast('Профиль сохранён!', 'success')
	})

	// ---------- УВЕДОМЛЕНИЯ (имитация) ----------
	document.getElementById('notifBtn').addEventListener('click', function () {
		const badge = document.getElementById('notifBadge')
		const count = parseInt(badge.textContent) || 0
		if (count > 0) {
			badge.style.display = 'none'
			badge.textContent = '0'
			showToast('Все уведомления прочитаны', 'info')
		} else {
			// Имитация нового уведомления
			const newNotif = Math.floor(Math.random() * 3) + 1
			badge.textContent = newNotif
			badge.style.display = 'flex'
			showToast(`У вас ${newNotif} новое уведомление!`, 'info')
		}
	})

	// ---------- АВАТАР (переход в профиль) ----------
	document.getElementById('avatarBtn').addEventListener('click', function () {
		switchTab('profile')
	})

	// ---------- СТАРТ ----------
	// Показываем главную вкладку по умолчанию
	switchTab('home')

	// Показываем приветственный тост
	setTimeout(() => {
		showToast('Добро пожаловать на LiveCast! 🎮', 'info')
	}, 500)
})()
