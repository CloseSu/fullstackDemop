const VolunteerPortal = {
    template: `
        <div class="volunteer-page">
            <header class="page-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <div>
                    <h2 class="page-title">{{ $t('volunteer.title') }}</h2>
                    <p class="page-subtitle">{{ $t('volunteer.subtitle') }}</p>
                </div>
                <div class="flex gap-3">
                    <button v-if="$root.auth.role === 'admin'" @click="openPublishModal" class="btn" style="background-color: var(--secondary); color: white; border: none; font-weight: bold;">
                        <span class="material-symbols-outlined" style="vertical-align: text-bottom;">grading</span> {{ $t('volunteer.publishSchedule') }}
                    </button>
                    <button v-if="$root.auth.role === 'staff'" @click="showAddTaskModal = true" class="btn btn-primary-solid" style="font-weight: bold;">
                        <span class="material-symbols-outlined" style="vertical-align: text-bottom;">add_task</span> {{ $t('volunteer.addNewTask') }}
                    </button>
                </div>
            </header>

            <div v-if="showSuccessPublish" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">check_circle</span> {{ $t('volunteer.successPublished') }}
            </div>
            
            <div v-if="showSuccessTaskAdded" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-fixed);">
                <span class="material-symbols-outlined">task_alt</span> {{ $t('volunteer.successTaskAdded') }}
            </div>

            <div v-if="showSuccessSignUp" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">volunteer_activism</span> Successfully applied for the shift!
            </div>

            <section class="grid-cols-1 lg:grid-cols-12" style="gap: 2rem; display: grid;">
                <!-- Calendar View -->
                <div class="lg:col-span-8 card card-low" style="padding: 2rem;">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-bold font-headline">{{ $t('volunteer.month') }}</h3>
                        <div class="flex gap-2">
                            <button class="btn btn-surface"><span class="material-symbols-outlined">chevron_left</span></button>
                            <button class="btn btn-surface"><span class="material-symbols-outlined">chevron_right</span></button>
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem; margin-bottom: 1rem; text-align: center; color: var(--on-surface-variant); font-size: 0.875rem; font-weight: 700;">
                        <div>{{ $t('volunteer.sun') }}</div><div>{{ $t('volunteer.mon') }}</div><div>{{ $t('volunteer.tue') }}</div><div>{{ $t('volunteer.wed') }}</div><div>{{ $t('volunteer.thu') }}</div><div>{{ $t('volunteer.fri') }}</div><div>{{ $t('volunteer.sat') }}</div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem;">
                        <!-- Mock Calendar Days -->
                        <div v-for="day in 31" :key="day" 
                             style="aspect-ratio: 1; border-radius: var(--radius-default); display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; cursor: pointer; transition: all 0.2s;"
                             :style="getDayStyle(day)"
                             @mouseover="hoverDay = day"
                             @mouseleave="hoverDay = null"
                        >
                            <span style="font-weight: 500;">{{ day }}</span>
                            <div v-if="getDemandStatus(day) === 'high'" style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--secondary); margin-top: 4px;"></div>
                            <div v-else-if="getDemandStatus(day) === 'medium'" style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--primary); margin-top: 4px;"></div>
                        </div>
                    </div>
                </div>

                <!-- Daily Tasks -->
                <div style="grid-column: span 4 / span 4; display: flex; flex-direction: column; gap: 1rem;">
                    <h3 class="text-lg font-bold font-headline mb-2">{{ $t('volunteer.tasksFor') }}</h3>
                    
                    <div v-for="task in tasks" :key="task.id" class="card flex flex-col gap-2 transition-all" :style="'padding: 1.5rem; border-left: 4px solid var(--' + task.theme + ');'">
                        <div class="flex justify-between items-start">
                            <h4 class="font-bold text-base">{{ task.titleKey ? $t(task.titleKey) : task.title }}</h4>
                            <span class="pill-tag" :style="task.theme === 'secondary' ? 'background-color: var(--secondary-container); color: var(--on-secondary-container);' : 'background-color: var(--primary-fixed); color: var(--on-primary-fixed);'">{{ task.time }}</span>
                        </div>
                        <p class="text-sm text-on-surface-variant">{{ task.descKey ? $t(task.descKey) : task.desc }}</p>
                        <div class="flex justify-between items-center mt-2">
                            <!-- Dynamic rendering of capacity depending on state -->
                            <span class="text-xs font-bold" :style="task.urgent ? 'color: var(--secondary);' : 'color: var(--on-surface-variant);'">
                                {{ task.assignedVolunteers.length }}/{{ task.maxVolunteers }} Filled
                                <span v-if="task.urgent">(Urgent)</span>
                            </span>
                            <div class="flex gap-2">
                                <button v-if="$root.auth.role === 'admin'" @click="openReviewModal(task.id)" class="btn btn-surface relative" style="padding: 0.5rem 1rem; font-size: 0.75rem; font-weight: bold; border: 1px solid var(--secondary);">
                                    {{ $t('volunteer.reviewApplications') }}
                                    <span v-if="getPendingCount(task.id) > 0" style="position: absolute; top: -6px; right: -6px; background-color: var(--error); color: var(--on-error); border-radius: 50%; width: 18px; height: 18px; font-size: 10px; display: flex; align-items: center; justify-content: center;">{{ getPendingCount(task.id) }}</span>
                                </button>
                                <button v-else-if="$root.auth.role === 'staff'" @click="openManageModal(task.id)" class="btn btn-primary-solid" style="padding: 0.5rem 1rem; font-size: 0.75rem; font-weight: bold;">
                                    {{ $t('volunteer.manageVolunteers') }}
                                </button>
                                <button v-else-if="hasApplied(task.id)" class="btn font-bold" style="background-color: var(--surface-container-high); color: var(--on-surface-variant); padding: 0.5rem 1rem; font-size: 0.75rem;" disabled>
                                    <span class="material-symbols-outlined" style="font-size: 1rem; vertical-align: middle; margin-right: 4px;">hourglass_empty</span> Pending
                                </button>
                                <button v-else class="btn font-bold" :style="task.theme === 'secondary' ? 'background-color: var(--secondary); color: white; padding: 0.5rem 1rem; font-size: 0.75rem;' : 'background-color: var(--primary); color: white; padding: 0.5rem 1rem; font-size: 0.75rem;'" @click="signUpForTask(task.id)">
                                    {{ $t('volunteer.signUp') }}
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div v-if="tasks.length === 0" class="card card-low" style="text-align: center; color: var(--on-surface-variant); font-style: italic;">
                        No tasks scheduled for today.
                    </div>
                </div>
            </section>

            <!-- PUBLISH MODAL (Admin) -->
            <div v-if="showPublishModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; box-sizing: border-box;">
                <div class="card" style="width: 420px; padding: 2.5rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <div class="flex items-center gap-2 text-xl font-bold font-headline mb-2" style="color: var(--secondary);">
                        <span class="material-symbols-outlined" style="font-size: 1.8rem;">gpp_good</span> {{ $t('volunteer.publishConfirmTitle') }}
                    </div>
                    <p class="text-on-surface-variant text-base">{{ $t('volunteer.unfilledWarning') }}</p>
                    <div class="flex gap-3 justify-end mt-6">
                        <button class="btn btn-surface text-base" style="padding: 0.6rem 1.2rem;" @click="showPublishModal = false">{{ $t('volunteer.cancel') }}</button>
                        <button class="btn text-base font-bold" style="background-color: var(--secondary); color: white; padding: 0.6rem 1.2rem; border-radius: 4px;" @click="confirmPublish">{{ $t('volunteer.confirm') }}</button>
                    </div>
                </div>
            </div>

            <!-- REVIEW MODAL (Admin) -->
            <div v-if="showReviewModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 500px; max-height: 80vh; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; overflow-y: auto; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <div class="flex justify-between items-center mb-4 border-b" style="padding-bottom: 1rem; border-color: var(--outline-variant);">
                        <h3 class="text-xl font-bold font-headline flex items-center">
                            <span class="material-symbols-outlined mr-2" style="color: var(--primary);">playlist_add_check</span>
                            {{ $t('volunteer.reviewApplications') }}
                        </h3>
                        <button class="btn btn-surface" style="padding: 0.4rem; line-height: 1;" @click="showReviewModal = false"><span class="material-symbols-outlined">close</span></button>
                    </div>
                    
                    <div v-if="pendingApplications.length === 0" class="text-center py-8" style="color: var(--on-surface-variant);">
                        <span class="material-symbols-outlined mb-2" style="font-size: 3rem; opacity: 0.5;">check_circle</span>
                        <p class="font-bold text-lg">All caught up!</p>
                        <p class="text-sm">No pending applications to review for this task.</p>
                    </div>
                    
                    <div v-for="app in pendingApplications" :key="app.id" class="card" style="padding: 1.2rem; background-color: var(--surface-container-lowest); border: 1px solid var(--outline-variant); display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <div class="flex items-center gap-3">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--primary-container); color: var(--on-primary-container); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem;">
                                {{ app.name.charAt(0) }}
                            </div>
                            <div>
                                <div class="font-bold text-on-surface mb-1">{{ app.name }}</div>
                                <div class="text-xs font-bold" style="color: var(--secondary);">Applied {{ app.time }}</div>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button class="btn btn-surface" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;" @click="rejectApp(app.id)">{{ $t('volunteer.reject') }}</button>
                            <button class="btn font-bold" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background-color: var(--secondary); color: white; border: none; border-radius: 4px;" @click="approveApp(app.id)">{{ $t('volunteer.approve') }}</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ADD TASK MODAL (Staff) -->
            <div v-if="showAddTaskModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 500px; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <h3 class="text-xl font-bold font-headline mb-2 flex items-center">
                        <span class="material-symbols-outlined mr-2" style="color: var(--primary);">add_task</span>
                        {{ $t('volunteer.addNewTask') }}
                    </h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('volunteer.taskName') }}</label>
                            <input type="text" v-model="newTask.title" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('volunteer.time') }}</label>
                            <input type="text" v-model="newTask.time" placeholder="e.g. 05:00 PM" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('volunteer.colorTheme') }}</label>
                            <select v-model="newTask.theme" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                                <option value="primary">Primary (Blue)</option>
                                <option value="secondary">Secondary (Org/Red)</option>
                                <option value="tertiary">Tertiary (Green)</option>
                            </select>
                        </div>
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('volunteer.maxVolunteers') }}</label>
                            <input type="number" v-model="newTask.maxVolunteers" min="1" max="10" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                    </div>

                    <div>
                        <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('volunteer.description') }}</label>
                        <textarea v-model="newTask.desc" rows="3" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface); resize: vertical;"></textarea>
                    </div>

                    <div class="flex gap-2 justify-end mt-4 pt-4" style="border-top: 1px solid var(--outline-variant);">
                        <button class="btn btn-surface" @click="showAddTaskModal = false">{{ $t('volunteer.cancel') }}</button>
                        <button class="btn btn-primary-solid font-bold" @click="saveNewTask">{{ $t('volunteer.saveTask') }}</button>
                    </div>
                </div>
            </div>

            <!-- MANAGE VOLUNTEERS MODAL (Staff) -->
            <div v-if="showManageStaffModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 500px; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <div class="flex justify-between items-center border-b pb-4 mb-2" style="border-color: var(--outline-variant);">
                        <h3 class="text-xl font-bold font-headline flex items-center">
                            <span class="material-symbols-outlined mr-2" style="color: var(--primary);">groups</span>
                            {{ $t('volunteer.staffBoardTitle') }}
                        </h3>
                        <button class="btn btn-surface p-1" style="line-height:1;" @click="showManageStaffModal = false"><span class="material-symbols-outlined">close</span></button>
                    </div>
                    
                    <h4 class="font-bold text-on-surface-variant text-lg">{{ activeTaskObj?.titleKey ? $t(activeTaskObj.titleKey) : activeTaskObj?.title }}</h4>
                    <p class="text-sm mb-2" style="color: var(--on-surface-variant);">Capacity: <strong style="color: var(--primary);">{{ activeTaskObj?.assignedVolunteers.length }} / {{ activeTaskObj?.maxVolunteers }}</strong></p>

                    <!-- Assigned List -->
                    <div class="flex flex-col gap-2 mb-4">
                        <div v-for="(vol, index) in activeTaskObj?.assignedVolunteers" :key="vol.id" class="flex justify-between items-center p-3 rounded" style="background: var(--surface-container-highest); border: 1px solid var(--outline-variant);">
                            <div class="font-bold text-on-surface flex items-center gap-2">
                                <span class="material-symbols-outlined" style="font-size: 1.2rem; color: var(--on-surface-variant);">person</span>
                                {{ vol.name }}
                            </div>
                            <button class="btn" style="background-color: var(--error-container); color: var(--on-error-container); padding: 0.3rem 0.6rem; font-size: 0.75rem; font-weight: bold;" @click="removeAssigned(index)">
                                {{ $t('volunteer.removeVolunteer') }}
                            </button>
                        </div>
                        <div v-if="activeTaskObj?.assignedVolunteers.length === 0" class="text-center py-4 italic" style="color: var(--on-surface-variant);">
                            No volunteers assigned to this task yet.
                        </div>
                    </div>

                    <!-- Manual Assign -->
                    <div class="flex items-center gap-2 mt-2 pt-4" style="border-top: 1px solid var(--outline-variant);">
                        <select v-model="manualAssignId" style="flex: 1; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface); color: var(--on-surface);">
                            <option value="">-- {{$t('volunteer.manualAssign')}} --</option>
                            <option v-for="vol in availableVolunteers" :key="vol.id" :value="vol.id">{{ vol.name }}</option>
                        </select>
                        <button class="btn btn-primary-solid font-bold px-4 py-2" @click="assignManual" :disabled="!manualAssignId">
                            <span class="material-symbols-outlined">person_add</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            hoverDay: null,
            showPublishModal: false,
            showReviewModal: false,
            showSuccessPublish: false,
            showAddTaskModal: false,
            showManageStaffModal: false,
            showSuccessTaskAdded: false,
            showSuccessSignUp: false,
            activeTaskId: null,
            
            newTask: {
                title: '',
                time: '',
                theme: 'primary',
                desc: '',
                maxVolunteers: 1
            },
            manualAssignId: '',

            // Mock Data: Registered Volunteers Pool
            mockRegisteredVolunteers: [
                { id: 'v1', name: 'Zoe Chang' },
                { id: 'v2', name: 'Felix Huang' },
                { id: 'v3', name: 'Grace Wu' },
                { id: 'v4', name: 'Lucas Chen' },
                { id: 'v5', name: 'Mia Lin' }
            ],

            // Mock Data: Initial Tasks
            tasks: [
                {
                    id: 'morningCleaning',
                    titleKey: 'volunteer.morningCleaning',
                    time: '09:00 AM',
                    theme: 'primary',
                    descKey: 'volunteer.morningCleaningDesc',
                    maxVolunteers: 4,
                    urgent: false,
                    assignedVolunteers: [
                        { id: 101, name: 'David Lee' },
                        { id: 102, name: 'Emma Watson' }
                    ]
                },
                {
                    id: 'dogWalking',
                    titleKey: 'volunteer.dogWalking',
                    time: '02:00 PM',
                    theme: 'secondary',
                    descKey: 'volunteer.dogWalkingDesc',
                    maxVolunteers: 3,
                    urgent: true,
                    assignedVolunteers: []
                }
            ],

            // Mock Data: Global pending applications across all tasks
            applications: [
                { id: 1, taskId: 'morningCleaning', name: 'Alice Chen', time: '2 hours ago', status: 'pending' },
                { id: 2, taskId: 'morningCleaning', name: 'Bob Smith', time: '5 hours ago', status: 'pending' },
                { id: 3, taskId: 'dogWalking', name: 'Charlie Lin', time: '1 day ago', status: 'pending' }
            ]
        }
    },
    computed: {
        pendingApplications() {
            return this.applications.filter(a => a.status === 'pending' && a.taskId === this.activeTaskId);
        },
        activeTaskObj() {
            return this.tasks.find(t => t.id === this.activeTaskId);
        },
        availableVolunteers() {
            if (!this.activeTaskObj) return [];
            return this.mockRegisteredVolunteers.filter(mv => 
                !this.activeTaskObj.assignedVolunteers.find(av => av.name === mv.name)
            );
        }
    },
    methods: {
        getDemandStatus(day) {
            if ([3, 10, 15, 24].includes(day)) return 'high';
            if ([2, 5, 8, 12, 18, 20].includes(day)) return 'medium';
            return 'full';
        },
        getDayStyle(day): Record<string, string> {
            const base: Record<string, string> = { backgroundColor: 'var(--surface)' };
            if (this.hoverDay === day) {
                base.backgroundColor = 'var(--surface-container-highest)';
            }
            if (day === 24) {
                base.border = '2px solid var(--primary)';
                base.backgroundColor = 'var(--surface-container-low)';
            }
            return base;
        },
        getPendingCount(taskId) {
            return this.applications.filter(a => a.status === 'pending' && a.taskId === taskId).length;
        },
        // Admin Audit
        openPublishModal() {
            this.showPublishModal = true;
        },
        confirmPublish() {
            this.showPublishModal = false;
            this.showSuccessPublish = true;
            setTimeout(() => { this.showSuccessPublish = false; }, 3000);
        },
        openReviewModal(taskId) {
            this.activeTaskId = taskId;
            this.showReviewModal = true;
        },
        approveApp(appId) {
            const app = this.applications.find(a => a.id === appId);
            if (app) {
                app.status = 'approved';
                const task = this.tasks.find(t => t.id === app.taskId);
                if (task) {
                    task.assignedVolunteers.push({ id: app.id, name: app.name });
                }
            }
        },
        rejectApp(appId) {
            const app = this.applications.find(a => a.id === appId);
            if (app) {
                app.status = 'rejected';
            }
        },
        // Staff Manage
        openManageModal(taskId) {
            this.activeTaskId = taskId;
            this.showManageStaffModal = true;
        },
        removeAssigned(index) {
            if (this.activeTaskObj) {
                this.activeTaskObj.assignedVolunteers.splice(index, 1);
            }
        },
        assignManual() {
            if (this.activeTaskObj && this.manualAssignId !== '') {
                const vol = this.mockRegisteredVolunteers.find(v => v.id === this.manualAssignId);
                if (vol) {
                    this.activeTaskObj.assignedVolunteers.push({
                        id: Date.now(),
                        name: vol.name
                    });
                }
                this.manualAssignId = '';
            }
        },
        // Staff Add
        saveNewTask() {
            if (!this.newTask.title) return;
            const t = {
                id: 'task_' + Date.now(),
                title: this.newTask.title,
                time: this.newTask.time,
                theme: this.newTask.theme,
                desc: this.newTask.desc,
                maxVolunteers: this.newTask.maxVolunteers,
                urgent: false,
                assignedVolunteers: []
            };
            this.tasks.push(t);
            this.showAddTaskModal = false;
            this.showSuccessTaskAdded = true;
            this.newTask = { title: '', time: '', theme: 'primary', desc: '', maxVolunteers: 1 };
            setTimeout(() => { this.showSuccessTaskAdded = false; }, 3000);
        },
        // Volunteer Sign Up
        hasApplied(taskId) {
            // Check if current user (we mock as "Volunteer User") is in pending applications
            return this.applications.some(a => a.taskId === taskId && a.name === 'Current Volunteer' && a.status === 'pending');
        },
        signUpForTask(taskId) {
            this.applications.push({
                id: Date.now(),
                taskId: taskId,
                name: 'Current Volunteer',
                time: 'Just now',
                status: 'pending'
            });
            this.showSuccessSignUp = true;
            setTimeout(() => { this.showSuccessSignUp = false; }, 3000);
        }
    }
};

export default VolunteerPortal;
