const InteractionBooking = {
    template: `
        <div class="booking-page">
            <header class="page-header" style="text-align: center; margin-bottom: 3rem;">
                <div style="max-width: 600px; margin: 0 auto;">
                    <h2 class="page-title gradient-text mb-4">{{ $t('booking.title') }}</h2>
                    <p class="text-lg text-on-surface-variant mb-6">{{ $t('booking.subtitle') }}</p>
                </div>
            </header>

            <div v-if="showSuccessMsg" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">check_circle</span> {{ $t(successMsgKey) }}
            </div>

            <!-- Manage Bookings Section -->
            <div class="mb-8 card card-low p-6" v-if="myBookings.length > 0 || $root.auth.isLoggedIn">
                <h3 class="text-xl font-bold font-headline mb-4 flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary">calendar_month</span> {{ $t('booking.myBookings') }}
                </h3>
                
                <div v-if="myBookings.length === 0" class="text-on-surface-variant italic text-sm">
                    {{ $t('booking.noBookings') }}
                </div>
                
                <div v-else class="flex flex-col gap-3">
                    <div v-for="booking in myBookings" :key="booking.id" class="flex justify-between items-center p-4 rounded" style="background-color: var(--surface); border: 1px solid var(--outline-variant);">
                        <div>
                            <div class="font-bold text-lg text-on-surface">{{ booking.animalName }}</div>
                            <div class="text-sm text-on-surface-variant flex items-center gap-2 mt-1">
                                <span class="material-symbols-outlined icon-sm">calendar_today</span> {{ booking.date }}
                                <span class="material-symbols-outlined icon-sm ml-2">schedule</span> {{ booking.time }}
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button @click="openEditModal(booking)" class="btn btn-surface" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">{{ $t('booking.edit') }}</button>
                            <button @click="deleteBooking(booking.id)" class="btn btn-surface" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; color: var(--error);">{{ $t('booking.delete') }}</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex justify-center mb-8">
                <div class="flex items-center gap-4 text-sm font-bold bg-surface-container-low px-6 py-3 rounded-full">
                    <div class="flex items-center gap-2 text-primary">
                        <span class="material-symbols-outlined icon-sm">looks_one</span> {{ $t('booking.selectAnimal') }}
                    </div>
                    <div style="width: 40px; height: 2px; background-color: var(--outline-variant);"></div>
                    <div class="flex items-center gap-2 text-on-surface-variant" style="opacity: 0.5;">
                        <span class="material-symbols-outlined icon-sm">looks_two</span> {{ $t('booking.chooseTime') }}
                    </div>
                </div>
            </div>

            <section class="grid-cols-1 md:grid-cols-3 lg:grid-cols-4" style="gap: 1.5rem; margin-bottom: 3rem; display: grid;">
                
                <!-- Animal Cards -->
                <div v-for="animal in animals" :key="animal.id" class="card" style="padding: 0; display: flex; flex-direction: column; cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='none'">
                    <div style="position: relative; height: 220px;">
                        <div style="position: absolute; inset: 0; background-color: var(--surface-container-high); z-index: 0; display: flex; align-items: center; justify-content: center;">
                            <img :src="animal.img" class="img-cover" :alt="animal.name" :style="animal.imgOpacity ? { opacity: animal.imgOpacity, width: '100%', height: '100%', objectFit: 'cover' } : { width: '100%', height: '100%', objectFit: 'cover' }">
                        </div>
                        <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 1rem; background: linear-gradient(transparent, rgba(0,0,0,0.7)); z-index: 1;">
                            <h3 class="text-xl font-headline font-bold text-on-primary">{{ animal.name }}</h3>
                        </div>
                    </div>
                    <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem; background-color: var(--surface);">
                        <div class="flex gap-2 flex-wrap mb-4">
                            <span v-for="(tag, idx) in animal.tags" :key="idx" class="pill-tag" :style="tag.theme === 'primary-fixed' ? 'background: var(--primary-fixed); color: var(--on-primary-fixed);' : 'background: var(--surface-container-high); color: var(--on-surface-variant);'">{{ $t(tag.key) }}</span>
                        </div>
                        <button @click="openBookModal(animal)" class="btn btn-surface w-full mt-auto" style="border: 1px solid var(--primary); color: var(--primary);">{{ $t(animal.selectKey) }}</button>
                    </div>
                </div>

                <!-- Empty State Mockup -->
                <div class="card" style="padding: 0; display: flex; flex-direction: column; border: 2px dashed var(--outline-variant); background: transparent; box-shadow: none;">
                    <div class="flex items-center justify-center h-full flex-col p-6 text-center text-on-surface-variant opacity-70">
                        <span class="material-symbols-outlined mb-2" style="font-size: 2rem;">search</span>
                        <p class="font-bold">{{ $t('booking.comingSoon') }}</p>
                    </div>
                </div>
            </section>

            <!-- BOOKING MODAL -->
            <div v-if="showBookingModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 450px; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <h3 class="text-xl font-bold font-headline mb-2 flex items-center">
                        <span class="material-symbols-outlined mr-2" style="color: var(--primary);">event_available</span>
                        {{ $t('booking.bookSession') }} - {{ selectedAnimal?.name }}
                    </h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('booking.date') }}</label>
                            <input type="date" v-model="bookingForm.date" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('booking.time') }}</label>
                            <input type="time" v-model="bookingForm.time" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                    </div>

                    <div class="flex gap-2 justify-end mt-4 pt-4" style="border-top: 1px solid var(--outline-variant);">
                        <button class="btn btn-surface" @click="showBookingModal = false">{{ $t('booking.cancel') }}</button>
                        <button class="btn btn-primary-solid font-bold" @click="saveBooking">{{ $t('booking.save') }}</button>
                    </div>
                </div>
            </div>

        </div>
    `,
    data() {
        return {
            showBookingModal: false,
            showSuccessMsg: false,
            successMsgKey: '',
            
            isEditing: false,
            editingBookingId: null,
            
            selectedAnimal: null,
            bookingForm: {
                date: '',
                time: ''
            },
            
            animals: [
                {
                    id: 'barnaby',
                    name: 'Barnaby',
                    selectKey: 'booking.selectBarnaby',
                    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-PxHnOR3_lbfl5MZ4ICIa3tnT3Rru_IXs9kNExHh2HWX_bhykf6w2AwTc2AAxEB06KfAFyVREKmi786LdHuZrsnRcln3huWwaGx50IDml-4uDhlW8S0I89ZxXuKRCyWnlbNAlcu38UwXPWR6k082Iqo1fJJasqJy92pXsOTZsmbOzWEh53WisbENXerdpwJVD2tKCgW2QFwp8kHYbf3xPD-h8_KpXZDFCtelo5umvsUQTIf4FIp3Cg8d7q2BG4edrFvrT8KoV1bI',
                    tags: [
                        { key: 'booking.friendly', theme: 'primary-fixed' },
                        { key: 'booking.active', theme: 'surface-container-high' }
                    ]
                },
                {
                    id: 'clementine',
                    name: 'Clementine',
                    selectKey: 'booking.selectClementine',
                    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB3vX45HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_ruguhKEiYVCHJtW9A9hw8Jpkj7_ye1k9Er4qYyH-W10ayAOJ2b-pmnlH8lfTrosuauhmkQhrlQJuY2ALyxvMwG3l4LMpNGpL6Oe1fDNE5vnpgN7uJMdkAVOGLQ2SVD7odZH-fZ3TNxI4qUvsm1pAWgfNYAZwxQrKwQNxQP8GhboP5yo_O4jTHMCBbJtXZNWXJkBJg0GPXUnLiZftsc',
                    imgOpacity: 0.9,
                    tags: [
                        { key: 'booking.shy', theme: 'surface-container-high' },
                        { key: 'booking.calmEnvironment', theme: 'surface-container-high' }
                    ]
                }
            ],
            
            myBookings: []
        }
    },
    methods: {
        openBookModal(animal) {
            this.selectedAnimal = animal;
            this.isEditing = false;
            this.editingBookingId = null;
            this.bookingForm.date = '';
            this.bookingForm.time = '';
            this.showBookingModal = true;
        },
        openEditModal(booking) {
            this.selectedAnimal = this.animals.find(a => a.id === booking.animalId);
            this.isEditing = true;
            this.editingBookingId = booking.id;
            this.bookingForm.date = booking.date;
            this.bookingForm.time = booking.time;
            this.showBookingModal = true;
        },
        saveBooking() {
            if (!this.bookingForm.date || !this.bookingForm.time) return;
            
            if (this.isEditing) {
                const bIndex = this.myBookings.findIndex(b => b.id === this.editingBookingId);
                if (bIndex !== -1) {
                    this.myBookings[bIndex].date = this.bookingForm.date;
                    this.myBookings[bIndex].time = this.bookingForm.time;
                }
                this.successMsgKey = 'booking.successUpdated';
            } else {
                this.myBookings.push({
                    id: Date.now(),
                    animalId: this.selectedAnimal.id,
                    animalName: this.selectedAnimal.name,
                    date: this.bookingForm.date,
                    time: this.bookingForm.time
                });
                this.successMsgKey = 'booking.successBooked';
            }
            
            this.showBookingModal = false;
            this.showSuccessMsg = true;
            setTimeout(() => {
                this.showSuccessMsg = false;
            }, 3000);
        },
        deleteBooking(id) {
            if (confirm(this.$t('booking.confirmDelete'))) {
                this.myBookings = this.myBookings.filter(b => b.id !== id);
            }
        }
    }
};

export default InteractionBooking;
