const AnimalDetails = {
    template: `
        <div class="animal-details-page pb-8" style="max-width: 1000px; margin: 0 auto;">
            <header class="flex justify-between items-center mb-6">
                <button class="btn btn-surface" @click="$router.push('/registry')">
                    <span class="material-symbols-outlined">arrow_back</span> {{ $t('registry.backToList') }}
                </button>
                <div v-if="canEdit">
                    <button v-if="!isEditing" class="btn btn-primary-solid" @click="isEditing = true">
                        <span class="material-symbols-outlined mr-2">edit</span> {{ $t('registry.editProfile') }}
                    </button>
                    <div v-else class="flex gap-2">
                        <button class="btn btn-surface" @click="cancelEdit">{{ $t('registry.cancelEdit') }}</button>
                        <button class="btn btn-primary-solid" @click="saveEdit">
                            <span class="material-symbols-outlined mr-2">save</span> {{ $t('registry.saveChanges') }}
                        </button>
                    </div>
                </div>
            </header>

            <div v-if="showSuccess" class="mb-6 p-4 rounded bg-primary-container text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container); color: var(--on-primary-container);">
                <span class="material-symbols-outlined">check_circle</span> {{ $t('registry.successSaved') }}
            </div>

            <div class="grid-cols-1 md:grid-cols-3" style="display: grid; gap: 1.5rem; justify-items: stretch; align-items: start;">
                <!-- Profile Image / Sidebar -->
                <div class="card p-0" style="overflow: hidden; height: fit-content;">
                    <img :src="animal.image" style="width: 100%; height: 300px; object-fit: cover;" :alt="animal.name">
                    <div style="padding: 1.5rem;">
                        <h2 class="text-3xl font-bold font-headline mb-2">{{ editData.name || animal.name }}</h2>
                        <div class="flex flex-wrap gap-2 mb-4 mt-2">
                            <span v-for="tag in animal.tags" :key="tag" class="pill-tag" style="background: var(--surface-container-high); color: var(--on-surface-variant);">{{ tag }}</span>
                            <span v-if="isEditing ? editData.status === 'medicalHold' : animal.status === 'medicalHold'" class="pill-tag" style="background-color: var(--secondary-container); color: var(--on-secondary-container);" v-show="$root.auth.role !== 'guest'">{{ $t('registry.medicalHold') }}</span>
                            <span v-else-if="isEditing ? editData.status === 'available' : animal.status === 'available'" class="pill-tag" style="background: var(--surface-container-high); color: var(--on-surface-variant);">{{ $t('registry.available') }}</span>
                        </div>
                    </div>
                </div>

                <!-- Details Form/View -->
                <div style="grid-column: span 2 / span 2; display: flex; flex-direction: column; gap: 1.5rem;">
                    <div class="card" style="padding: 1.5rem;">
                        <h3 class="text-xl font-bold font-headline mb-4 pb-2" style="border-bottom: 1px solid var(--outline-variant);">{{ $t('registry.details') }}</h3>
                        
                        <div class="grid-cols-1 md:grid-cols-2" style="display: grid; gap: 1rem; margin-bottom: 1rem;">
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.name') }}</label>
                                <input v-if="isEditing" type="text" v-model="editData.name" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                                <p v-else class="text-lg">{{ animal.name }}</p>
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.status') }}</label>
                                <select v-if="isEditing" v-model="editData.status" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                                    <option value="available">{{ $t('registry.available') }}</option>
                                    <option value="medicalHold">{{ $t('registry.medicalHold') }}</option>
                                </select>
                                <p v-else class="text-lg">{{ animal.status === 'available' ? $t('registry.available') : $t('registry.medicalHold') }}</p>
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.species') }}</label>
                                <input v-if="isEditing" type="text" v-model="editData.species" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                                <p v-else class="text-lg">{{ animal.species }}</p>
                            </div>
                            <div>
                                <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.age') }}</label>
                                <input v-if="isEditing" type="text" v-model="editData.age" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface);">
                                <p v-else class="text-lg">{{ animal.age }}</p>
                            </div>
                        </div>

                        <div style="margin-bottom: 1rem;">
                            <label class="text-sm font-bold text-on-surface-variant block mb-1">{{ $t('registry.bio') }}</label>
                            <textarea v-if="isEditing" v-model="editData.bio" rows="4" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-container-low); color: var(--on-surface); resize: vertical;"></textarea>
                            <p v-else class="text-base" style="line-height: 1.6;">{{ animal.bio }}</p>
                        </div>
                    </div>

                    <!-- Medical Notes (Hidden from Guest) -->
                    <div v-if="$root.auth.role !== 'guest'" class="card" style="padding: 1.5rem; background-color: var(--surface-container-lowest); border: 1px solid var(--outline-variant);">
                        <h3 class="text-xl font-bold font-headline mb-2 flex items-center gap-2" style="color: var(--secondary);">
                            <span class="material-symbols-outlined">health_and_safety</span>
                            {{ $t('registry.medicalNotes') }}
                        </h3>
                        <p class="text-sm mb-4" style="color: var(--on-surface-variant);">{{ $t('registry.hiddenFromGuest') }}</p>
                        
                        <textarea v-if="isEditing" v-model="editData.medicalNotes" rows="3" style="width: 100%; padding: 0.5rem; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface); color: var(--on-surface); resize: vertical;"></textarea>
                        <p v-else style="font-size: 1rem; font-style: italic; color: var(--on-surface);">{{ animal.medicalNotes || 'No notes available.' }}</p>
                    </div>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            isEditing: false,
            showSuccess: false,
            // Mock DB
            animals: {
                barnaby: {
                    name: 'Barnaby',
                    status: 'available',
                    species: 'Beagle Mix',
                    age: '2 years',
                    gender: 'Male',
                    bio: 'Barnaby is a high-energy, friendly Beagle mix who loves to play fetch and go for long walks. He is great with other dogs and kids. Known for his cheerful bay when he hears the treat bag.',
                    medicalNotes: 'Up to date on vaccinations. Minor ear infection treated last month successfully. Monitor left ear during grooming.',
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-PxHnOR3_lbfl5MZ4ICIa3tnT3Rru_IXs9kNExHh2HWX_bhykf6w2AwTc2AAxEB06KfAFyVREKmi786LdHuZrsnRcln3huWwaGx50IDml-4uDhlW8S0I89ZxXuKRCyWnlbNAlcu38UwXPWR6k082Iqo1fJJasqJy92pXsOTZsmbOzWEh53WisbENXerdpwJVD2tKCgW2QFwp8kHYbf3xPD-h8_KpXZDFCtelo5umvsUQTIf4FIp3Cg8d7q2BG4edrFvrT8KoV1bI',
                    tags: ['Good with dogs', 'High Energy']
                },
                clementine: {
                    name: 'Clementine',
                    status: 'medicalHold',
                    species: 'Domestic Short Hair',
                    age: '4 months',
                    gender: 'Female',
                    bio: 'Clementine is a timid but sweet kitten. She needs a calm environment to come out of her shell. She enjoys quiet cuddles and warm spots by the window.',
                    medicalNotes: 'Currently on antibiotics for an upper respiratory infection. DO NOT exposed to other unvaccinated kittens. Treatment ends on Nov 1.',
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB3vX45HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_ruguhKEiYVCHJtW9A9hw8Jpkj7_ye1k9Er4qYyH-W10ayAOJ2b-pmnlH8lfTrosuauhmkQhrlQJuY2ALyxvMwG3l4LMpNGpL6Oe1fDNE5vnpgN7uJMdkAVOGLQ2SVD7odZH-fZ3TNxI4qUvsm1pAWgfNYAZwxQrKwQNxQP8GhboP5yo_O4jTHMCBbJtXZNWXJkBJg0GPXUnLiZftsc',
                    tags: ['Timid']
                }
            },
            animal: {},
            editData: {}
        }
    },
    computed: {
        canEdit() {
            return ['admin', 'staff'].includes(this.$root.auth.role);
        }
    },
    created() {
        this.loadAnimal();
    },
    watch: {
        '$route.params.id': 'loadAnimal'
    },
    methods: {
        loadAnimal() {
            const id = this.$route.params.id || 'barnaby';
            // Default to barnaby if invalid ID
            this.animal = this.animals[id] ? JSON.parse(JSON.stringify(this.animals[id])) : Object.values(this.animals)[0];
            this.editData = JSON.parse(JSON.stringify(this.animal));
        },
        cancelEdit() {
            this.isEditing = false;
            // Restore editData from animal
            this.editData = JSON.parse(JSON.stringify(this.animal));
        },
        saveEdit() {
            this.animal = JSON.parse(JSON.stringify(this.editData));
            this.isEditing = false;
            this.showSuccess = true;
            setTimeout(() => {
                this.showSuccess = false;
            }, 3000);
        }
    }
}

export default AnimalDetails;
