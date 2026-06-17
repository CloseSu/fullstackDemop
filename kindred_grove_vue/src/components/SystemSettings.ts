const SystemSettings = {
    template: `
        <div class="settings-page">
            <header class="page-header" style="flex-direction: column; align-items: flex-start; margin-bottom: 2rem;">
                <h2 class="page-title gradient-text mb-2">{{ $t('settings.title') }}</h2>
                <p class="text-lg text-on-surface-variant">{{ $t('settings.subtitle') }}</p>
            </header>

            <section class="card" style="padding: 2rem; overflow-x: auto;">
                <h3 class="text-xl font-bold font-headline mb-6 flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary">admin_panel_settings</span>
                    {{ $t('settings.permissionsLabel') }}
                </h3>
                
                <table style="width: 100%; border-collapse: collapse; min-width: 800px;">
                    <thead>
                        <tr>
                            <th style="padding: 1rem; border-bottom: 2px solid var(--outline-variant); text-align: left; color: var(--on-surface-variant); font-size: 0.875rem; text-transform: uppercase;">{{ $t('settings.module') }}</th>
                            <th style="padding: 1rem; border-bottom: 2px solid var(--outline-variant); text-align: center; color: var(--on-surface);"><div class="flex flex-col items-center"><span class="material-symbols-outlined mb-1" style="color: var(--primary);">shield_person</span>{{ $t('settings.roleAdmin') }}</div></th>
                            <th style="padding: 1rem; border-bottom: 2px solid var(--outline-variant); text-align: center; color: var(--on-surface);"><div class="flex flex-col items-center"><span class="material-symbols-outlined mb-1" style="color: var(--secondary);">badge</span>{{ $t('settings.roleStaff') }}</div></th>
                            <th style="padding: 1rem; border-bottom: 2px solid var(--outline-variant); text-align: center; color: var(--on-surface);"><div class="flex flex-col items-center"><span class="material-symbols-outlined mb-1" style="color: var(--tertiary);">volunteer_activism</span>{{ $t('settings.roleVolunteer') }}</div></th>
                            <th style="padding: 1rem; border-bottom: 2px solid var(--outline-variant); text-align: center; color: var(--on-surface);"><div class="flex flex-col items-center"><span class="material-symbols-outlined mb-1" style="color: var(--on-surface-variant);">person</span>{{ $t('settings.roleGuest') }}</div></th>
                        </tr>
                    </thead>
                    <tbody class="text-sm">
                        <!-- Dashboard Row -->
                        <tr style="border-bottom: 1px solid var(--outline-variant);">
                            <td style="padding: 1rem; font-weight: bold; color: var(--on-surface);">{{ $t('settings.dashboard') }}</td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.dashboard.admin" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="readOnly">{{ $t('settings.readOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.dashboard.staff" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="readOnly">{{ $t('settings.readOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.dashboard.volunteer" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="readOnly">{{ $t('settings.readOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.dashboard.guest" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="readOnly">{{ $t('settings.readOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                        </tr>
                        
                        <!-- Registry Row -->
                        <tr style="border-bottom: 1px solid var(--outline-variant);">
                            <td style="padding: 1rem; font-weight: bold; color: var(--on-surface);">{{ $t('settings.registry') }}</td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.registry.admin" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="basicView">{{ $t('settings.basicView') }}</option>
                                    <option value="publicView">{{ $t('settings.publicView') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.registry.staff" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="basicView">{{ $t('settings.basicView') }}</option>
                                    <option value="publicView">{{ $t('settings.publicView') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.registry.volunteer" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="basicView">{{ $t('settings.basicView') }}</option>
                                    <option value="publicView">{{ $t('settings.publicView') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.registry.guest" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="writeRead">{{ $t('settings.writeRead') }}</option>
                                    <option value="basicView">{{ $t('settings.basicView') }}</option>
                                    <option value="publicView">{{ $t('settings.publicView') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                        </tr>

                        <!-- Volunteer Row -->
                        <tr style="border-bottom: 1px solid var(--outline-variant);">
                            <td style="padding: 1rem; font-weight: bold; color: var(--on-surface);">{{ $t('settings.volunteer') }}</td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.volunteer.admin" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="auditSchedule">{{ $t('settings.auditSchedule') }}</option>
                                    <option value="manageSchedule">{{ $t('settings.manageSchedule') }}</option>
                                    <option value="signUpOnly">{{ $t('settings.signUpOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.volunteer.staff" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="auditSchedule">{{ $t('settings.auditSchedule') }}</option>
                                    <option value="manageSchedule">{{ $t('settings.manageSchedule') }}</option>
                                    <option value="signUpOnly">{{ $t('settings.signUpOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.volunteer.volunteer" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="auditSchedule">{{ $t('settings.auditSchedule') }}</option>
                                    <option value="manageSchedule">{{ $t('settings.manageSchedule') }}</option>
                                    <option value="signUpOnly">{{ $t('settings.signUpOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.volunteer.guest" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="auditSchedule">{{ $t('settings.auditSchedule') }}</option>
                                    <option value="manageSchedule">{{ $t('settings.manageSchedule') }}</option>
                                    <option value="signUpOnly">{{ $t('settings.signUpOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                        </tr>

                        <!-- Marketplace Row -->
                        <tr style="border-bottom: 1px solid var(--outline-variant);">
                            <td style="padding: 1rem; font-weight: bold; color: var(--on-surface);">{{ $t('settings.marketplace') }}</td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.marketplace.admin" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="manageGoals">{{ $t('settings.manageGoals') }}</option>
                                    <option value="processOrders">{{ $t('settings.processOrders') }}</option>
                                    <option value="checkoutOnly">{{ $t('settings.checkoutOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.marketplace.staff" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="manageGoals">{{ $t('settings.manageGoals') }}</option>
                                    <option value="processOrders">{{ $t('settings.processOrders') }}</option>
                                    <option value="checkoutOnly">{{ $t('settings.checkoutOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.marketplace.volunteer" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="manageGoals">{{ $t('settings.manageGoals') }}</option>
                                    <option value="processOrders">{{ $t('settings.processOrders') }}</option>
                                    <option value="checkoutOnly">{{ $t('settings.checkoutOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.marketplace.guest" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="manageGoals">{{ $t('settings.manageGoals') }}</option>
                                    <option value="processOrders">{{ $t('settings.processOrders') }}</option>
                                    <option value="checkoutOnly">{{ $t('settings.checkoutOnly') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                        </tr>

                        <!-- Booking Row -->
                        <tr>
                            <td style="padding: 1rem; font-weight: bold; color: var(--on-surface);">{{ $t('settings.booking') }}</td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.booking.admin" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="bookingConfig">{{ $t('settings.bookingConfig') }}</option>
                                    <option value="bookingVerify">{{ $t('settings.bookingVerify') }}</option>
                                    <option value="bookingManage">{{ $t('settings.bookingManage') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.booking.staff" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="bookingConfig">{{ $t('settings.bookingConfig') }}</option>
                                    <option value="bookingVerify">{{ $t('settings.bookingVerify') }}</option>
                                    <option value="bookingManage">{{ $t('settings.bookingManage') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.booking.volunteer" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="bookingConfig">{{ $t('settings.bookingConfig') }}</option>
                                    <option value="bookingVerify">{{ $t('settings.bookingVerify') }}</option>
                                    <option value="bookingManage">{{ $t('settings.bookingManage') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                            <td style="padding: 1rem; text-align: center;">
                                <select v-model="permissions.booking.guest" class="perm-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background-color: var(--surface-container-low); width: 100%; max-width: 180px; font-size: 0.8rem; color: var(--on-surface);">
                                    <option value="bookingConfig">{{ $t('settings.bookingConfig') }}</option>
                                    <option value="bookingVerify">{{ $t('settings.bookingVerify') }}</option>
                                    <option value="bookingManage">{{ $t('settings.bookingManage') }}</option>
                                    <option value="noAccess">{{ $t('settings.noAccess') }}</option>
                                </select>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </div>
    `,
    data() {
        return {
            permissions: {
                dashboard: { admin: 'writeRead', staff: 'readOnly', volunteer: 'noAccess', guest: 'noAccess' },
                registry: { admin: 'writeRead', staff: 'writeRead', volunteer: 'basicView', guest: 'publicView' },
                volunteer: { admin: 'auditSchedule', staff: 'manageSchedule', volunteer: 'signUpOnly', guest: 'noAccess' },
                marketplace: { admin: 'manageGoals', staff: 'processOrders', volunteer: 'checkoutOnly', guest: 'checkoutOnly' },
                booking: { admin: 'bookingConfig', staff: 'bookingVerify', volunteer: 'noAccess', guest: 'bookingManage' }
            }
        }
    }
};

export default SystemSettings;
