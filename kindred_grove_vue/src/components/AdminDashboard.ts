const AdminDashboard = {
    template: `
        <div class="dashboard-page">
            <header class="page-header">
                <div>
                    <h2 class="page-title">{{ $t('admin.overview') }}</h2>
                    <p class="page-subtitle">{{ $t('admin.greeting') }}</p>
                </div>
                <div class="status-badge">
                    <span class="material-symbols-outlined text-primary">partly_cloudy_day</span>
                    <span>{{ $t('admin.date') }}</span>
                </div>
            </header>

            <section class="grid-cols-1 md:grid-cols-3 mb-8">
                <!-- Total Animals Card -->
                <div class="card card-lg" style="position: relative;">
                    <div style="position: absolute; right: -20px; top: -20px; width: 120px; height: 120px; background-color: rgba(200, 236, 193, 0.2); border-radius: 50%; filter: blur(20px);"></div>
                    <div class="flex justify-between items-start mb-6" style="position: relative; z-index: 10;">
                        <div class="bento-icon-wrapper" style="background-color: var(--surface-container-low);">
                            <span class="material-symbols-outlined text-primary">pets</span>
                        </div>
                        <span class="pill-tag" style="background-color: var(--primary-fixed); color: var(--on-primary-fixed);">{{ $t('admin.thisWeek') }}</span>
                    </div>
                    <div style="position: relative; z-index: 10;">
                        <h3 class="text-sm font-label uppercase tracking-wider text-on-surface-variant mb-1">{{ $t('admin.totalAnimals') }}</h3>
                        <div class="text-value-lg">142</div>
                    </div>
                </div>

                <!-- Visitor Count Card -->
                <div class="card card-lg" style="position: relative;">
                    <div style="position: absolute; right: -20px; top: -20px; width: 120px; height: 120px; background-color: rgba(190, 156, 71, 0.1); border-radius: 50%; filter: blur(20px);"></div>
                    <div class="flex justify-between items-start mb-6" style="position: relative; z-index: 10;">
                        <div class="bento-icon-wrapper" style="background-color: var(--surface-container-low);">
                            <span class="material-symbols-outlined" style="color: var(--tertiary);">group</span>
                        </div>
                        <span class="pill-tag" style="background-color: var(--surface-variant); color: var(--on-surface-variant);">{{ $t('admin.todaysEst') }}</span>
                    </div>
                    <div style="position: relative; z-index: 10;">
                        <h3 class="text-sm font-label uppercase tracking-wider text-on-surface-variant mb-1">{{ $t('admin.expectedVisitors') }}</h3>
                        <div class="text-value-lg">85</div>
                    </div>
                </div>

                <!-- Urgent Alerts Card -->
                <div class="card card-lg" style="background-color: var(--secondary-container);">
                    <div class="flex justify-between items-start mb-6">
                        <div class="bento-icon-wrapper" style="background-color: rgba(255,255,255,0.2);">
                            <span class="material-symbols-outlined" style="color: var(--on-secondary-container);">warning</span>
                        </div>
                        <span class="pill-tag" style="background-color: rgba(255,255,255,0.3); color: var(--on-secondary-container);">{{ $t('admin.actionNeeded') }}</span>
                    </div>
                    <div>
                        <h3 class="text-sm font-label uppercase tracking-wider mb-1" style="color: var(--on-secondary-container); opacity: 0.9;">{{ $t('admin.urgentAlerts') }}</h3>
                        <div class="text-2xl font-bold font-headline mb-2" style="color: var(--on-secondary-container);">{{ $t('admin.itemsLow') }}</div>
                        <p class="text-sm font-body" style="color: var(--on-secondary-container); opacity: 0.8; line-height: 1.2;">{{ $t('admin.alertDetail') }}</p>
                    </div>
                </div>
            </section>

            <section class="grid-cols-1 lg:grid-cols-12 mb-8" style="gap: 2rem;">
                <div class="lg:col-span-8 card card-low" style="padding: 2rem;">
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <h3 class="text-xl font-bold font-headline mb-1">{{ $t('admin.adoptionTrends') }}</h3>
                            <p class="text-sm text-on-surface-variant">{{ $t('admin.trendsSubtitle') }}</p>
                        </div>
                        <button class="btn btn-surface">{{ $t('admin.last6Months') }}</button>
                    </div>
                    <div style="height: 200px; display: flex; align-items: flex-end; gap: 1rem; width: 100%;">
                        <!-- Faux chart -->
                        <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;">
                            <div style="height: 40%; width: 100%; background: rgba(71, 102, 68, 0.2); border-radius: 4px 4px 0 0;"></div>
                            <div style="height: 60%; width: 100%; background: var(--primary); border-radius: 4px 4px 0 0;"></div>
                            <span style="font-size: 12px; text-align: center; color: var(--on-surface-variant); margin-top: 8px;">{{ $t('admin.may') }}</span>
                        </div>
                        <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;">
                            <div style="height: 30%; width: 100%; background: rgba(71, 102, 68, 0.2); border-radius: 4px 4px 0 0;"></div>
                            <div style="height: 75%; width: 100%; background: var(--primary); border-radius: 4px 4px 0 0;"></div>
                            <span style="font-size: 12px; text-align: center; color: var(--on-surface-variant); margin-top: 8px;">{{ $t('admin.jun') }}</span>
                        </div>
                        <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;">
                            <div style="height: 50%; width: 100%; background: rgba(71, 102, 68, 0.2); border-radius: 4px 4px 0 0;"></div>
                            <div style="height: 55%; width: 100%; background: var(--primary); border-radius: 4px 4px 0 0;"></div>
                            <span style="font-size: 12px; text-align: center; color: var(--on-surface-variant); margin-top: 8px;">{{ $t('admin.jul') }}</span>
                        </div>
                        <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;">
                            <div style="height: 65%; width: 100%; background: rgba(71, 102, 68, 0.2); border-radius: 4px 4px 0 0;"></div>
                            <div style="height: 90%; width: 100%; background: var(--primary); border-radius: 4px 4px 0 0;"></div>
                            <span style="font-size: 12px; text-align: center; color: var(--on-surface-variant); margin-top: 8px;">{{ $t('admin.aug') }}</span>
                        </div>
                        <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;">
                            <div style="height: 40%; width: 100%; background: rgba(71, 102, 68, 0.2); border-radius: 4px 4px 0 0;"></div>
                            <div style="height: 80%; width: 100%; background: var(--primary); border-radius: 4px 4px 0 0;"></div>
                            <span style="font-size: 12px; text-align: center; color: var(--on-surface-variant); margin-top: 8px;">{{ $t('admin.sep') }}</span>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-4 card" style="padding: 2rem;">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="bento-icon-wrapper" style="background-color: var(--primary-fixed);">
                            <span class="material-symbols-outlined" style="color: var(--on-primary-fixed);">auto_awesome</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold font-headline">{{ $t('admin.sanctuaryAI') }}</h3>
                            <p class="text-xs uppercase tracking-wider text-on-surface-variant">{{ $t('admin.dailyInsights') }}</p>
                        </div>
                    </div>
                    <div class="flex flex-col gap-4 mb-6">
                        <div style="padding: 1rem; background-color: var(--surface); border: 1px solid var(--outline-variant); border-radius: var(--radius-default); font-size: 0.875rem;">
                            <strong style="color: var(--primary); display: block; margin-bottom: 4px;">{{ $t('admin.morningBriefing') }}</strong>
                            {{ $t('admin.aiBriefingText') }}
                        </div>
                    </div>
                    <button class="btn w-full" style="border: 1px solid rgba(71,102,68,0.2); color: var(--primary);"><span class="material-symbols-outlined icon-sm">chat</span> {{ $t('admin.askAssistant') }}</button>
                </div>
            </section>
        </div>
    `
};

export default AdminDashboard;
