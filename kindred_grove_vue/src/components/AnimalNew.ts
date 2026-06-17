const AnimalNew = {
    template: `
        <div class="animal-details-page pb-8" style="max-width: 1000px; margin: 0 auto;">
            <header class="flex justify-between items-center mb-6">
                <button class="btn btn-surface" @click="$router.push('/registry')">
                    <span class="material-symbols-outlined">arrow_back</span> {{ $t('registry.backToList') }}
                </button>
                <button class="btn btn-primary-solid" @click="saveProfile">
                    <span class="material-symbols-outlined mr-2">add_task</span> {{ $t('registry.createProfile') }}
                </button>
            </header>

            <div v-if="showSuccess" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">check_circle</span> {{ $t('registry.successCreated') }}
            </div>

            <div class="grid-cols-1 md:grid-cols-3" style="display: grid; gap: 1.5rem; justify-items: stretch; align-items: start;">
                <!-- Image Sidebar -->
                <div class="card p-0" style="overflow: hidden; height: fit-content; padding: 1.5rem;">
                    <div v-if="formData.image" style="margin-bottom: 1rem; border-radius: 8px; overflow: hidden; height: 200px; background-color: var(--surface-container-high);">
                        <img :src="formData.image" style="width: 100%; height: 100%; object-fit: cover;" alt="Preview">
                    </div>
                    <div v-else style="margin-bottom: 1rem; border-radius: 8px; height: 200px; background-color: var(--surface-container-high); display: flex; align-items: center; justify-content: center; color: var(--on-surface-variant);">
                        <span class="material-symbols-outlined" style="font-size: 3rem; opacity: 0.5;">add_photo_alternate</span>
                    </div>

                    <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.imageUpload') }}</label>
                    <input type="text" v-model="formData.image" placeholder="https://..." style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                </div>

                <!-- Form View -->
                <div style="grid-column: span 2 / span 2; display: flex; flex-direction: column; gap: 1.5rem;">
                    <div class="card" style="padding: 1.5rem;">
                        <h3 class="text-xl font-bold font-headline mb-4 pb-2" style="border-bottom: 1px solid var(--outline-variant);">{{ $t('registry.details') }}</h3>
                        
                        <div class="grid-cols-1 md:grid-cols-2" style="display: grid; gap: 1rem; margin-bottom: 1rem;">
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.name') }}</label>
                                <input type="text" v-model="formData.name" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.status') }}</label>
                                <select v-model="formData.status" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                                    <option value="available">{{ $t('registry.available') }}</option>
                                    <option value="medicalHold">{{ $t('registry.medicalHold') }}</option>
                                </select>
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.species') }}</label>
                                <input type="text" v-model="formData.species" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.age') }}</label>
                                <input type="text" v-model="formData.age" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                            </div>
                        </div>

                        <div style="margin-bottom: 1rem;">
                            <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.bio') }}</label>
                            <textarea v-model="formData.bio" rows="4" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface); resize: vertical;"></textarea>
                        </div>
                    </div>

                    <!-- Medical Notes -->
                    <div class="card" style="padding: 1.5rem; background-color: var(--surface-container-lowest); border: 1px solid var(--outline-variant);">
                        <h3 class="text-xl font-bold font-headline mb-2 flex items-center gap-2" style="color: var(--secondary);">
                            <span class="material-symbols-outlined">health_and_safety</span>
                            {{ $t('registry.medicalNotes') }}
                        </h3>
                        <p class="text-sm mb-4" style="color: var(--on-surface-variant);">{{ $t('registry.hiddenFromGuest') }}</p>
                        
                        <textarea v-model="formData.medicalNotes" rows="3" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface); color: var(--on-surface); resize: vertical;"></textarea>
                    </div>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            showSuccess: false,
            // default form values
            formData: {
                name: '',
                status: 'available',
                species: '',
                age: '',
                gender: '',
                bio: '',
                medicalNotes: '',
                image: ''
            }
        }
    },
    methods: {
        saveProfile() {
            this.showSuccess = true;
            // simulate API / DB write
            setTimeout(() => {
                this.$router.push('/registry');
            }, 1500);
        }
    }
}

export default AnimalNew;
