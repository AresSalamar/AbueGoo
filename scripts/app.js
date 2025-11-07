function initializeAppUI() {

    const mainAppMenuButton = document.getElementById('main-app-menu-button');
    const mainAppSidebar = document.getElementById('main-app-sidebar');
    const closeMainAppSidebarButton = document.getElementById('close-main-app-sidebar'); 
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const logoutButton = document.getElementById('logout-button'); // Botón de Cerrar Sesión
    const openProfilePageButton = document.getElementById('open-profile-page-button'); // Botón para abrir Perfil
    
    function openMainAppSidebar() {
        if (mainAppSidebar) mainAppSidebar.classList.add('is-open');
    }
    
    function closeMainAppSidebar() { 
        if (mainAppSidebar) mainAppSidebar.classList.remove('is-open');
    }
    
    if (mainAppMenuButton) mainAppMenuButton.addEventListener('click', openMainAppSidebar);
    if (closeMainAppSidebarButton) closeMainAppSidebarButton.addEventListener('click', closeMainAppSidebar); 
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMainAppSidebar);
    
    const appPageMain = document.getElementById('app-page-main');
    const appPageNavigation = document.getElementById('app-page-navigation');
    const appPageProfile = document.getElementById('app-page-profile'); 

    const searchRouteForm = document.getElementById('search-route-form');
    const navigateBackButton = document.getElementById('navigate-back-button');
    const finishNavigationButton = document.getElementById('finish-navigation-button'); 
    const profileBackButton = document.getElementById('profile-back-button'); 
    const saveProfileButton = document.getElementById('save-profile-button'); 

    if (searchRouteForm && appPageMain && appPageNavigation) {
        searchRouteForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            appPageMain.classList.add('hidden');
            appPageNavigation.classList.remove('hidden');
        });
    }

    function returnToAppMain() {
        if (appPageNavigation) appPageNavigation.classList.add('hidden');
        if (appPageProfile) appPageProfile.classList.add('hidden'); 
        if (appPageMain) appPageMain.classList.remove('hidden');
    }

    if (navigateBackButton) {
        navigateBackButton.addEventListener('click', (e) => {
            e.preventDefault();
            returnToAppMain();
        });
    }
    if (finishNavigationButton) {
        finishNavigationButton.addEventListener('click', (e) => {
            e.preventDefault();
            returnToAppMain();
        });
    }
    
    if (openProfilePageButton && appPageMain && appPageProfile) {
        openProfilePageButton.addEventListener('click', (e) => {
            e.preventDefault();
            appPageMain.classList.add('hidden');
            appPageProfile.classList.remove('hidden');
            closeMainAppSidebar(); 
        });
    }
    if (profileBackButton) {
        profileBackButton.addEventListener('click', (e) => {
            e.preventDefault();
            returnToAppMain();
        });
    }
    if (saveProfileButton) {
        saveProfileButton.addEventListener('click', (e) => {
            e.preventDefault();
            returnToAppMain(); 
        });
    }

    const reportModal = document.getElementById('report-modal');
    const openReportModalButton = document.getElementById('open-report-modal-button');
    const closeReportModalButton = document.getElementById('close-report-modal');
    const submitReportButton = document.getElementById('submit-report-button'); 

    function openReportModal() {
        if (reportModal) reportModal.classList.add('is-open');
    }

    function closeReportModal() {
        if (reportModal) reportModal.classList.remove('is-open');
    }

    if (openReportModalButton) openReportModalButton.addEventListener('click', openReportModal);
    if (closeReportModalButton) closeReportModalButton.addEventListener('click', closeReportModal);
    
    if (submitReportButton) {
        submitReportButton.addEventListener('click', (e) => {
            e.preventDefault();
            closeReportModal(); 
        });
    }
    
    if (reportModal) {
        reportModal.addEventListener('click', (e) => {
            if (e.target === reportModal) {
                closeReportModal();
            }
        });
    }

    function handleButtonGroup(groupId, selectedClasses) {
        const group = document.getElementById(groupId);
        if (!group) return;
        const buttons = group.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault(); 
                buttons.forEach(btn => btn.classList.remove(...selectedClasses));
                e.currentTarget.classList.add(...selectedClasses);
            });
        });
    }
    
    const selectedTypeClasses = ['bg-green-600', 'text-white', 'border-green-600', 'dark:border-green-600'];
    const selectedCategoryClasses = ['bg-green-100', 'dark:bg-green-900', 'border-green-500', 'dark:border-green-500'];

    handleButtonGroup('report-type-group', selectedTypeClasses);
    handleButtonGroup('report-category-group', selectedCategoryClasses);

    
    const landingPageContainer = document.getElementById('landing-page-container');
    const mainAppContainer = document.getElementById('main-app-container');

    if (logoutButton && landingPageContainer && mainAppContainer) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            closeMainAppSidebar(); 
            mainAppContainer.classList.add('hidden'); 
            landingPageContainer.classList.remove('hidden'); 

            if (appPageNavigation) appPageNavigation.classList.add('hidden');
            if (appPageProfile) appPageProfile.classList.add('hidden');
            if (appPageMain) appPageMain.classList.remove('hidden'); 
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = document.querySelectorAll('#mobile-menu .mobile-menu-link');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });
    }
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });


    const themeToggle = document.getElementById('theme-toggle');
    const lightIcon = document.getElementById('theme-icon-light');
    const darkIcon = document.getElementById('theme-icon-dark');
    const html = document.documentElement;

    function applyTheme(theme) {
        if (theme === 'dark') {
            html.classList.add('dark');
            darkIcon.classList.add('hidden');
            lightIcon.classList.remove('hidden');
        } else {
            html.classList.remove('dark');
            lightIcon.classList.add('hidden');
            darkIcon.classList.remove('hidden');
        }
    }

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
    applyTheme(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = html.classList.toggle('dark');
            const newTheme = isDark ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            applyTheme(newTheme);
        });
    }

    const sectionsToFade = document.querySelectorAll('.fade-in-section');

    if (sectionsToFade.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // observer.unobserve(entry.target); 
                }
            });
        }, {
            threshold: 0.1
        });

        sectionsToFade.forEach(section => {
            observer.observe(section);
        });
    }

    const loginModal = document.getElementById('login-modal');
    const closeLoginModalButton = document.getElementById('close-login-modal'); 
    const openLoginDesktop = document.getElementById('open-login-desktop');
    const openLoginMobile = document.getElementById('open-login-mobile');
    const registerModal = document.getElementById('register-modal');
    const closeRegisterModalButton = document.getElementById('close-register-modal'); 
    const openRegisterLink = document.getElementById('open-register-link');
    const openLoginLink = document.getElementById('open-login-link');

    function openLoginModal(e) {
        if (e) e.preventDefault(); 
        if (loginModal) loginModal.classList.add('is-open');
        if (mobileMenu) mobileMenu.classList.remove('open');
    }
    function closeLoginModal() {
        if (loginModal) loginModal.classList.remove('is-open');
    }
    function openRegisterModal(e) {
        if (e) e.preventDefault();
        if (registerModal) registerModal.classList.add('is-open');
    }
    function closeRegisterModal() {
        if (registerModal) registerModal.classList.remove('is-open');
    }

    if (openLoginDesktop) openLoginDesktop.addEventListener('click', openLoginModal);
    if (openLoginMobile) openLoginMobile.addEventListener('click', openLoginModal);
    if (closeLoginModalButton) closeLoginModalButton.addEventListener('click', closeLoginModal);
    if (closeRegisterModalButton) closeRegisterModalButton.addEventListener('click', closeRegisterModal);

    if (openRegisterLink) {
        openRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            closeLoginModal();  
            openRegisterModal(); 
        });
    }
    if (openLoginLink) {
        openLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            closeRegisterModal(); 
            openLoginModal();   
        });
    }

    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) closeLoginModal();
        });
    }
    if (registerModal) {
        registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) closeRegisterModal();
        });
    }

    const loginForm = document.getElementById('login-form');
    const landingPageContainer = document.getElementById('landing-page-container');
    const mainAppContainer = document.getElementById('main-app-container');

    if (loginForm && landingPageContainer && mainAppContainer) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            closeLoginModal();
            landingPageContainer.classList.add('hidden');
            mainAppContainer.classList.remove('hidden');
            
            initializeAppUI();
        });
    }
});