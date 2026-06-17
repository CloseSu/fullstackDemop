const AnimalRegistry = {
    template: `
        <div class="registry-page">
            <header class="page-header">
                <div>
                    <h2 class="page-title">{{ $t('registry.title') }}</h2>
                    <p class="page-subtitle">{{ $t('registry.subtitle') }}</p>
                </div>
                <div class="flex gap-3">
                    <button class="btn btn-surface" @click="showFilter = !showFilter">
                        <span class="material-symbols-outlined">filter_list</span> {{ $t('registry.filter') }}
                    </button>
                    <!-- Show "New Profile" only if user role is admin -->
                    <button v-if="$root.auth.role === 'admin'" @click="$router.push('/registry/new')" class="btn btn-primary-solid">
                        <span class="material-symbols-outlined">add</span> {{ $t('registry.newProfile') }}
                    </button>
                </div>
            </header>

            <!-- Filter Panel -->
            <div v-show="showFilter" class="card mb-6" style="padding: 1rem 1.5rem; border: 1px solid var(--outline-variant); background-color: var(--surface-container-lowest);">
                <div class="flex items-center gap-4">
                    <label class="font-bold text-on-surface-variant whitespace-nowrap">{{ $t('registry.filterByStatus') }}</label>
                    <select v-model="filterStatus" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface); color: var(--on-surface); min-width: 200px;">
                        <option value="all">{{ $t('registry.allStatus') }}</option>
                        <option value="available">{{ $t('registry.available') }}</option>
                        <option value="medicalHold">{{ $t('registry.medicalHold') }}</option>
                    </select>
                </div>
            </div>

            <section class="grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style="gap: 1.5rem;">
                <!-- Animal Cards -->
                <div v-for="animal in filteredAnimals" :key="animal.id" class="card" style="padding: 0; display: flex; flex-direction: column; cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='none'" @click="$router.push('/registry/' + animal.id)">
                    <div style="position: relative; height: 220px;">
                        <img :src="animal.image" class="img-cover" :alt="animal.name">
                        <div v-if="animal.status === 'available'" style="position: absolute; top: 12px; right: 12px; background-color: var(--surface); color: var(--on-surface);" class="pill-tag">{{ $t('registry.available') }}</div>
                        <div v-else-if="animal.status === 'medicalHold'" v-show="$root.auth.role !== 'guest'" style="position: absolute; top: 12px; right: 12px; background-color: var(--secondary-container); color: var(--on-secondary-container);" class="pill-tag">{{ $t('registry.medicalHold') }}</div>
                    </div>
                    <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem;">
                        <h3 class="text-xl font-headline font-bold">{{ animal.name }}</h3>
                        <p class="text-sm text-on-surface-variant">{{ $t(animal.descKey) }}</p>
                        <div class="flex gap-2 flex-wrap" style="margin-top: auto; padding-top: 1rem;">
                            <span v-for="tagKey in animal.tagsKey" :key="tagKey" class="pill-tag" style="background: var(--surface-container-high); color: var(--on-surface-variant);">{{ $t(tagKey) }}</span>
                        </div>
                    </div>
                </div>

                <div v-if="filteredAnimals.length === 0" style="grid-column: 1 / -1; padding: 3rem; text-align: center; color: var(--on-surface-variant);">
                    <span class="material-symbols-outlined mb-2" style="font-size: 3rem; opacity: 0.5;">search_off</span>
                    <p>No animals found matching this filter.</p>
                </div>
            </section>
        </div>
    `,
    data() {
        return {
            showFilter: false,
            filterStatus: 'all',
            animals: [
                {
                    id: 'barnaby',
                    name: 'Barnaby',
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-PxHnOR3_lbfl5MZ4ICIa3tnT3Rru_IXs9kNExHh2HWX_bhykf6w2AwTc2AAxEB06KfAFyVREKmi786LdHuZrsnRcln3huWwaGx50IDml-4uDhlW8S0I89ZxXuKRCyWnlbNAlcu38UwXPWR6k082Iqo1fJJasqJy92pXsOTZsmbOzWEh53WisbENXerdpwJVD2tKCgW2QFwp8kHYbf3xPD-h8_KpXZDFCtelo5umvsUQTIf4FIp3Cg8d7q2BG4edrFvrT8KoV1bI',
                    status: 'available',
                    descKey: 'registry.barnabyDesc',
                    tagsKey: ['registry.goodWithDogs', 'registry.highEnergy']
                },
                {
                    id: 'clementine',
                    name: 'Clementine',
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB3vX45HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_HVt6BrWIX7YEaunnSS50uyLV0TWsxzZE6l2Cd7c7BNCbENBAc44_ruguhKEiYVCHJtW9A9hw8Jpkj7_ye1k9Er4qYyH-W10ayAOJ2b-pmnlH8lfTrosuauhmkQhrlQJuY2ALyxvMwG3l4LMpNGpL6Oe1fDNE5vnpgN7uJMdkAVOGLQ2SVD7odZH-fZ3TNxI4qUvsm1pAWgfNYAZwxQrKwQNxQP8GhboP5yo_O4jTHMCBbJtXZNWXJkBJg0GPXUnLiZftsc',
                    status: 'medicalHold',
                    descKey: 'registry.clementineDesc',
                    tagsKey: ['registry.timid']
                }
            ]
        }
    },
    computed: {
        filteredAnimals() {
            if (this.filterStatus === 'all') {
                return this.animals;
            }
            return this.animals.filter(a => a.status === this.filterStatus);
        }
    }
};

export default AnimalRegistry;
