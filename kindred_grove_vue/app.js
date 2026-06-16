// Component stubs (implemented in other files)
// AdminDashboard, AnimalRegistry, AnimalDetails, AnimalNew, VolunteerPortal, DonationMarketplace, InteractionBooking, Login, SystemSettings

// Global Auth Store
const authStore = Vue.reactive({
    isLoggedIn: false,
    username: '',
    role: '' // 'admin', 'staff', 'volunteer', or 'guest'
});

const routes = [
    { path: '/login', component: Login, meta: { public: true } },
    { path: '/', component: AdminDashboard, meta: { roles: ['admin', 'staff'] } },
    { path: '/registry', component: AnimalRegistry, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/registry/new', component: AnimalNew, meta: { roles: ['admin'] } },
    { path: '/registry/:id', component: AnimalDetails, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/volunteer', component: VolunteerPortal, meta: { roles: ['admin', 'staff', 'volunteer'] } },
    { path: '/marketplace', component: DonationMarketplace, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/booking', component: InteractionBooking, meta: { roles: ['admin', 'staff', 'guest'] } },
    { path: '/settings', component: SystemSettings, meta: { roles: ['admin'] } },
]

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes,
})

// Route Guards
router.beforeEach((to, from, next) => {
    if (!to.meta.public && !authStore.isLoggedIn) {
        // Redirect to login if trying to access secured route while logged out
        return next('/login');
    }
    if (to.path === '/login' && authStore.isLoggedIn) {
        // Redirect if already logged in
        return next(['admin', 'staff'].includes(authStore.role) ? '/' : '/registry');
    }
    if (to.meta.roles && !to.meta.roles.includes(authStore.role)) {
        // Redirect if user doesn't have the right role
        return next('/registry');
    }
    next();
});

// i18n configurations
const messages = {
    en: {
        login: {
            welcome: 'Welcome Back',
            instruction: 'Sign in to access The Sanctuary workspace.',
            username: 'Username',
            usernameHolder: 'admin, staff, volunteer, or guest',
            password: 'Password',
            signIn: 'Sign In',
            mockHelper: 'Mock Accounts:',
            mockHelperOr: ',',
            errorPassword: 'Invalid password. Hint: 123',
            errorUser: 'User not found. Use admin, staff, volunteer, or guest.'
        },
        nav: {
            title: 'The Sanctuary',
            subtitle: 'Editorial Workspace',
            dashboard: 'Dashboard',
            registry: 'Animal Registry',
            volunteer: 'Volunteer Schedule',
            wishlist: 'Donation Wishlist',
            bookings: 'Interaction Bookings',
            settings: 'Settings',
            support: 'Support',
            logout: 'Logout'
        },
        admin: {
            overview: 'Overview',
            greeting: 'Good morning. Here is today\'s operational summary.',
            date: 'Tuesday, Oct 24',
            totalAnimals: 'Total Animals in Care',
            thisWeek: '+4 this week',
            expectedVisitors: 'Expected Visitors',
            todaysEst: 'Today\'s Est.',
            urgentAlerts: 'Urgent Supply Alerts',
            actionNeeded: 'Action Needed',
            itemsLow: '2 Items Low',
            alertDetail: 'Puppy formula (Est. 1 day left) & Medium blankets.',
            adoptionTrends: 'Adoption Trends',
            trendsSubtitle: 'Monthly successful placements vs. intakes',
            last6Months: 'Last 6 Months',
            may: 'May', jun: 'Jun', jul: 'Jul', aug: 'Aug', sep: 'Sep',
            sanctuaryAI: 'Sanctuary AI',
            dailyInsights: 'Daily Insights',
            morningBriefing: 'Morning Briefing:',
            aiBriefingText: 'Adoption rates are trending 15% higher this month. Consider scheduling additional volunteer orientations to support the increased foot traffic expected this weekend.',
            askAssistant: 'Ask Assistant'
        },
        registry: {
            title: 'Animal Registry',
            subtitle: 'Manage profiles, medical records, and adoption statuses.',
            filter: 'Filter',
            newProfile: 'New Profile',
            available: 'Available',
            medicalHold: 'Medical Hold',
            goodWithDogs: 'Good with dogs',
            highEnergy: 'High Energy',
            timid: 'Timid',
            barnabyDesc: 'Beagle Mix • 2 years • Male',
            clementineDesc: 'Domestic Short Hair • 4 months • Female',
            backToList: 'Back to Registry',
            details: 'Profile Details',
            editProfile: 'Edit Mode',
            saveChanges: 'Save Changes',
            cancelEdit: 'Cancel',
            name: 'Name',
            status: 'Status',
            species: 'Species / Breed',
            age: 'Age',
            gender: 'Gender',
            bio: 'Biography / Description',
            medicalNotes: 'Medical & Internal Notes (Staff Only)',
            hiddenFromGuest: 'Hidden from public view',
            successSaved: 'Profile updated successfully.',
            imageUpload: 'Image URL',
            createProfile: 'Create Profile',
            successCreated: 'New animal profile created successfully!',
            allStatus: 'All Statuses',
            filterByStatus: 'Filter by Status'
        },
        volunteer: {
            title: 'Volunteer Portal',
            subtitle: 'Schedule your shifts and view available tasks.',
            month: 'October 2026',
            sun: 'SUN', mon: 'MON', tue: 'TUE', wed: 'WED', thu: 'THU', fri: 'FRI', sat: 'SAT',
            highDemand: 'High Demand',
            slotsAvailable: 'Slots Available',
            full: 'Full',
            tasksFor: 'Tasks for Oct 24',
            morningCleaning: 'Morning Cleaning',
            morningCleaningDesc: 'Assist with kennel sanitization and fresh bedding.',
            filled2_4: '2/4 Filled',
            signUp: 'Sign Up',
            dogWalking: 'Dog Walking',
            dogWalkingDesc: 'Afternoon exercise and enrichment for medium/large dogs.',
            priority0_3: 'Priority: 0/3 Filled',
            publishSchedule: 'Publish Schedule',
            addNewTask: 'Add Task',
            manageVolunteers: 'Manage Volunteers',
            reviewApplications: 'Review Applications',
            publishConfirmTitle: 'Confirm Publication',
            unfilledWarning: 'There are still some empty slots this week.',
            confirm: 'Confirm',
            cancel: 'Cancel',
            applicantName: 'Applicant',
            applicantName: 'Applicant',
            approve: 'Approve',
            reject: 'Reject',
            successPublished: 'Schedule published successfully.',
            taskName: 'Task Name',
            time: 'Time',
            maxVolunteers: 'Required Volunteers',
            description: 'Description',
            colorTheme: 'Color Theme',
            saveTask: 'Save Task',
            removeVolunteer: 'Remove',
            manualAssign: 'Assign Volunteer...',
            staffBoardTitle: 'Staff Scheduling Board',
            successTaskAdded: 'New task created successfully!'
        },
        marketplace: {
            currentNeed: 'Current Need',
            winterDrive: 'Winter Comfort Drive',
            winterDriveDesc: 'Help us prepare the sanctuary for the colder months. Your direct material donations ensure immediate comfort for our animals.',
            funded65: '65% Funded',
            goal200: 'Goal: 200 items',
            wishlist: 'Shelter Wishlist',
            cart: 'Cart ({count})',
            successAddedToCart: 'Successfully added to cart!',
            cartTitle: 'Your Cart',
            cartEmpty: 'Your cart is empty.',
            total: 'Total:',
            checkout: 'Proceed to Checkout',
            close: 'Close',
            fleaPrevention: 'Flea & Tick Prevention',
            fleaDesc: 'Monthly treatment for medium dogs.',
            current: 'Current:',
            urgentTarget: 'Urgent Target:',
            addToCart: 'Add to Cart',
            puppyKibble: 'Puppy Kibble (15lbs)',
            kibbleDesc: 'High-protein formula for growing pups.',
            target: 'Target:',
            fleeceBlankets: 'Fleece Blankets',
            blanketsDesc: 'Durable, washable blankets for cold nights.',
            addProduct: 'Add Product',
            delete: 'Delete',
            productName: 'Product Name',
            productDesc: 'Description',
            price: 'Price ($)',
            iconUrl: 'Icon (Material Symbol)',
            currentAmount: 'Current Amount',
            targetAmount: 'Target Amount',
            cancel: 'Cancel',
            save: 'Save',
            successAdded: 'New product added successfully!'
        },
        booking: {
            title: 'Meet Your Match',
            subtitle: 'Schedule a dedicated interaction session with our residents in a calm, controlled environment.',
            selectAnimal: 'Select Animal',
            chooseTime: 'Choose Time',
            friendly: 'Friendly',
            active: 'Active',
            selectBarnaby: 'Select Barnaby',
            shy: 'Shy',
            calmEnvironment: 'Calm Environment',
            selectClementine: 'Select Clementine',
            comingSoon: 'More animals coming soon.',
            myBookings: 'My Bookings',
            manageBookings: 'Manage Bookings',
            date: 'Date',
            time: 'Time',
            edit: 'Edit',
            delete: 'Delete',
            save: 'Save',
            cancel: 'Cancel',
            successBooked: 'Booking confirmed!',
            successUpdated: 'Booking updated successfully.',
            confirmDelete: 'Are you sure you want to cancel this booking?',
            noBookings: 'No upcoming bookings.',
            bookSession: 'Book Session'
        },
        settings: {
            title: 'System Settings',
            subtitle: 'Configure platform access and module functionalities.',
            permissionsLabel: 'Permission Configuration',
            module: 'Business Module',
            roleAdmin: 'Center Admin',
            roleStaff: 'Staff',
            roleVolunteer: 'Volunteer',
            roleGuest: 'Guest / Public',
            dashboard: 'Dashboard & Finances',
            registry: 'Animal Registry & Supplies',
            volunteer: 'Volunteer Scheduling',
            marketplace: 'Donations & Wishlist',
            booking: 'Interaction Booking',
            writeRead: 'Full Access (Read & Write)',
            readOnly: 'View Only (Read)',
            noAccess: 'No Access',
            basicView: 'Basic Data View Only',
            publicView: 'Public Data View Only',
            manageGoals: 'Manage Projects & Goals',
            processOrders: 'Process Orders & Receipts',
            checkoutOnly: 'Personal Checkout Only',
            auditSchedule: 'Publish & Audit Schedule',
            manageSchedule: 'Manage Schedule',
            signUpOnly: 'Sign Up & Check In',
            bookingConfig: 'Configure Rules & Slots',
            bookingVerify: 'Verify On-site Appts',
            bookingManage: 'Manage Personal Appts'
        }
    },
    'zh-TW': {
        login: {
            welcome: '歡迎回來',
            instruction: '請登錄以進入 Sanctuary 管理系統。',
            username: '帳號',
            usernameHolder: '輸入 admin, staff, volunteer, 或 guest',
            password: '密碼',
            signIn: '登入',
            mockHelper: '測試帳號：',
            mockHelperOr: '、',
            errorPassword: '密碼錯誤。提示: 123',
            errorUser: '找不到該帳號，測試請輸入 admin, staff, volunteer, 或 guest。'
        },
        nav: {
            title: '鄰里收容中心',
            subtitle: '營運管理工作區',
            dashboard: '營運儀表板',
            registry: '動物檔案維護',
            volunteer: '志工排班管理',
            wishlist: '物資認購清單',
            bookings: '動物互動預約',
            settings: '系統設定',
            support: '客服支援',
            logout: '登出系統'
        },
        admin: {
            overview: '總覽',
            greeting: '早安，這是今日的營運摘要。',
            date: '10月24日 星期二',
            totalAnimals: '在收動物總數',
            thisWeek: '本週新增 +4',
            expectedVisitors: '預計訪客數',
            todaysEst: '今日預估',
            urgentAlerts: '急缺物資提醒',
            actionNeeded: '需要處理',
            itemsLow: '2 項物資即將耗盡',
            alertDetail: '幼犬奶粉 (預估剩餘 1 天) & 中型保暖毯。',
            adoptionTrends: '領養趨勢',
            trendsSubtitle: '每月成功領養數量與入庫數量對比',
            last6Months: '過去 6 個月',
            may: '5月', jun: '6月', jul: '7月', aug: '8月', sep: '9月',
            sanctuaryAI: '營運助理 AI',
            dailyInsights: '每日洞察',
            morningBriefing: '早晨會報：',
            aiBriefingText: '本月領養率呈現 15% 的成長趨勢。考慮到本週末預期的較高人潮，建議額外安排志工培訓會議以支援現場。',
            askAssistant: '詢問助理'
        },
        registry: {
            title: '動物檔案',
            subtitle: '管理動物檔案、醫療紀錄與領養狀態。',
            filter: '篩選',
            newProfile: '新增檔案',
            available: '開放領養',
            medicalHold: '醫療觀察中',
            goodWithDogs: '與狗親近',
            highEnergy: '活力充沛',
            timid: '膽小怯生',
            barnabyDesc: '米格魯混血 • 2歲 • 公',
            clementineDesc: '米克斯家貓 • 4個月 • 母',
            backToList: '返回檔案列表',
            details: '詳細資料',
            editProfile: '進入編輯模式',
            saveChanges: '儲存變更',
            cancelEdit: '取消',
            name: '動物名稱',
            status: '領養狀態',
            species: '品種 / 種類',
            age: '年齡',
            gender: '性別',
            bio: '自我介紹與描述',
            medicalNotes: '內部與醫療備註 (僅員工可見)',
            hiddenFromGuest: '已向一般訪客隱藏',
            successSaved: '檔案已成功更新。',
            imageUpload: '首圖圖片連結',
            createProfile: '建立檔案',
            successCreated: '成功建立新生/入所動物檔案！',
            allStatus: '全部狀態',
            filterByStatus: '以狀態篩選'
        },
        volunteer: {
            title: '志工排班',
            subtitle: '安排您的班表並查看可用的任務。',
            month: '2026年 10月',
            sun: '日', mon: '一', tue: '二', wed: '三', thu: '四', fri: '五', sat: '六',
            highDemand: '急缺人力',
            slotsAvailable: '仍可報名',
            full: '已滿班',
            tasksFor: '10月24日 任務',
            morningCleaning: '早晨環境清潔',
            morningCleaningDesc: '協助收容所消毒與更換乾淨墊材。',
            filled2_4: '已報名 2/4',
            signUp: '我要報名',
            dogWalking: '幼犬與成犬遛狗',
            dogWalkingDesc: '下午時段帶領中大型犬進行活動與運動。',
            priority0_3: '急缺：已報名 0/3',
            publishSchedule: '審核與發布大表',
            addNewTask: '新增排班任務',
            manageVolunteers: '排班調度處理',
            reviewApplications: '審核排班申請',
            publishConfirmTitle: '確認發布班表',
            unfilledWarning: '提醒您：本週仍有一些待招募的急缺任務。',
            confirm: '確認發布',
            cancel: '取消',
            applicantName: '報名者',
            applicantName: '報名者',
            approve: '核准',
            reject: '婉拒',
            successPublished: '班表已成功對外發布推播。',
            taskName: '任務名稱',
            time: '時間',
            maxVolunteers: '所需總人數',
            description: '任務描述',
            colorTheme: '卡片色系',
            saveTask: '儲存並新增',
            removeVolunteer: '強制除名',
            manualAssign: '手動安插新指派人員...',
            staffBoardTitle: '人事調度控制台',
            successTaskAdded: '新任務已成功排入本日班表！'
        },
        marketplace: {
            currentNeed: '目前需求',
            winterDrive: '冬季保暖計畫',
            winterDriveDesc: '幫助我們為寒冷的月份做準備。您直接的物資捐贈能確保動物們立刻獲得溫暖。',
            funded65: '已達成 65%',
            goal200: '目標：200件',
            wishlist: '中心願景清單',
            cart: '購物車 ({count})',
            successAddedToCart: '已成功加入購物車！',
            cartTitle: '您的購物車',
            cartEmpty: '您的購物車目前是空的。',
            total: '總計:',
            checkout: '前往結帳',
            close: '關閉',
            fleaPrevention: '除蚤除蜱滴劑',
            fleaDesc: '中型犬每月的例行預防藥物。',
            current: '目前庫存:',
            urgentTarget: '急缺目標:',
            addToCart: '加入購物車',
            puppyKibble: '幼犬飼料 (15磅)',
            kibbleDesc: '幫助成長中幼犬發育的高蛋白配方。',
            target: '目標:',
            fleeceBlankets: '法蘭絨保暖毯',
            blanketsDesc: '耐洗耐用，在寒冷夜晚提供溫暖的毯子。',
            addProduct: '新增物資',
            delete: '刪除',
            productName: '物資名稱',
            productDesc: '物資描述',
            price: '單價 ($)',
            iconUrl: '圖示 (Material Symbol)',
            currentAmount: '目前庫存',
            targetAmount: '目標數量',
            cancel: '取消',
            save: '儲存',
            successAdded: '成功新增物資！'
        },
        booking: {
            title: '預約動物互動',
            subtitle: '在平靜、受控的環境中，安排與收容所動物專屬的互動時間。',
            selectAnimal: '選擇動物',
            chooseTime: '選擇時段',
            friendly: '親人',
            active: '好動',
            selectBarnaby: '選擇 Barnaby',
            shy: '害羞',
            calmEnvironment: '需要安靜環境',
            selectClementine: '選擇 Clementine',
            comingSoon: '更多動物即滿開放預約。',
            myBookings: '我的預約',
            manageBookings: '管理預約',
            date: '日期',
            time: '時間',
            edit: '修改',
            delete: '取消預約',
            save: '儲存',
            cancel: '返回',
            successBooked: '預約成功！',
            successUpdated: '預約已成功更新。',
            confirmDelete: '確定要取消此預約嗎？',
            noBookings: '目前沒有即將到來的預約。',
            bookSession: '預約互動'
        },
        settings: {
            title: '系統功能',
            subtitle: '配置平台存取權限與各業務模組功能。',
            permissionsLabel: '權限配置',
            module: '業務模組',
            roleAdmin: '中心管理員',
            roleStaff: '營運人員',
            roleVolunteer: '註冊志工',
            roleGuest: '一般公眾 / 客人',
            dashboard: '營運看板與財務',
            registry: '動物檔案與物資',
            volunteer: '志工排班管理',
            marketplace: '捐款與物資認購',
            booking: '互動預約系統',
            writeRead: '可查看與編輯 (完整)',
            readOnly: '僅可查看',
            noAccess: '無權限',
            basicView: '僅供查看基本資料',
            publicView: '僅供查看公開資料',
            manageGoals: '管理項目與目標',
            processOrders: '訂單與收據處理',
            checkoutOnly: '進行個人捐款/認購',
            auditSchedule: '審核與發布班表',
            manageSchedule: '排班調度',
            signUpOnly: '選擇時段報名/簽到',
            bookingConfig: '設定開放時段與規則',
            bookingVerify: '現場核對預約名單',
            bookingManage: '提出與管理個人預約'
        }
    }
};

const i18n = VueI18n.createI18n({
    locale: 'en', // set locale
    fallbackLocale: 'en',
    messages,
});

const app = Vue.createApp({
    data() {
        return {
            mobileNavOpen: false,
            auth: authStore
        }
    },
    computed: {
        currentLangLabel() {
            return this.$i18n.locale === 'en' ? '中文' : 'EN';
        }
    },
    methods: {
        toggleLocale() {
            this.$i18n.locale = this.$i18n.locale === 'en' ? 'zh-TW' : 'en';
        },
        login(username) {
            this.auth.isLoggedIn = true;
            this.auth.username = username;
            this.auth.role = username; 
            this.$router.push(['admin', 'staff'].includes(this.auth.role) ? '/' : '/registry');
        },
        logout() {
            this.auth.isLoggedIn = false;
            this.auth.username = '';
            this.auth.role = '';
            this.$router.push('/login');
        }
    },
    watch: {
        $route(to, from) {
            // Close mobile nav on route change
            this.mobileNavOpen = false;
            // Scroll to top on route change
            window.scrollTo(0, 0);
        }
    }
});

// Expose global auth variable to components
app.config.globalProperties.$auth = authStore;

app.use(i18n);
app.use(router);
app.mount('#app');
