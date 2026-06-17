const DonationMarketplace = {
    template: `
        <div class="marketplace-page">
            <header class="page-header" style="flex-direction: column; align-items: flex-start; background: linear-gradient(to right, var(--surface-container-low), var(--surface)); padding: 3rem; border-radius: var(--radius-lg); margin-bottom: 3rem; position: relative; overflow: hidden;">
                <div style="position: absolute; right: -50px; top: -50px; width: 300px; height: 300px; background-color: rgba(141, 78, 45, 0.05); border-radius: 50%; filter: blur(40px);"></div>
                <div style="position: relative; z-index: 10; max-width: 600px;">
                    <span class="pill-tag" style="background-color: var(--secondary-container); color: var(--on-secondary-container); margin-bottom: 1rem; display: inline-block;">{{ $t('marketplace.currentNeed') }}</span>
                    <h2 class="page-title text-value-lg mb-4" style="line-height: 1.1;">{{ $t('marketplace.winterDrive') }}</h2>
                    <p class="text-lg text-on-surface-variant mb-6">{{ $t('marketplace.winterDriveDesc') }}</p>
                    <div style="width: 100%; height: 8px; background-color: var(--surface-variant); border-radius: 4px; overflow: hidden; margin-bottom: 0.5rem;">
                        <div style="width: 65%; height: 100%; background-color: var(--secondary);"></div>
                    </div>
                    <div class="flex justify-between text-sm font-bold text-on-surface-variant">
                        <span>{{ $t('marketplace.funded65') }}</span>
                        <span>{{ $t('marketplace.goal200') }}</span>
                    </div>
                </div>
            </header>

            <div v-if="showSuccessMsg" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">check_circle</span> {{ $t('marketplace.successAdded') }}
            </div>

            <div v-if="showCartSuccessMsg" class="mb-6 p-4 rounded text-on-primary-container font-bold flex items-center gap-2 transition-opacity duration-300" style="background-color: var(--primary-container);">
                <span class="material-symbols-outlined">shopping_cart_checkout</span> {{ $t('marketplace.successAddedToCart') }}
            </div>

            <div class="flex justify-between items-center mb-6">
                <div class="flex items-center gap-3">
                    <h3 class="text-2xl font-bold font-headline">{{ $t('marketplace.wishlist') }}</h3>
                    <button v-if="$root.auth.role === 'admin' || $root.auth.role === 'staff'" @click="showAddModal = true" class="btn btn-primary-solid" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">
                        <span class="material-symbols-outlined" style="font-size: 1.2rem; vertical-align: middle;">add</span> {{ $t('marketplace.addProduct') }}
                    </button>
                </div>
                <button class="btn btn-surface" @click="showCartModal = true">
                    <span class="material-symbols-outlined">shopping_cart</span> 
                    {{ $t('marketplace.cart', { count: cartItems.length }) }}
                </button>
            </div>

            <section class="grid-cols-1 md:grid-cols-3" style="gap: 2rem; display: grid;">
                <!-- Product Card -->
                <div v-for="(product, index) in products" :key="product.id" class="card card-low relative" style="padding: 1.5rem; display: flex; flex-direction: column; align-items: center; text-align: center;">
                    
                    <!-- Delete Button for Admins/Staff -->
                    <button v-if="$root.auth.role === 'admin' || $root.auth.role === 'staff'" @click="deleteProduct(index)" class="btn btn-surface absolute top-2 right-2 flex items-center justify-center p-1" style="color: var(--error); border-color: transparent;" :title="$t('marketplace.delete')">
                        <span class="material-symbols-outlined">delete</span>
                    </button>

                    <div style="width: 120px; height: 120px; border-radius: 50%; background-color: var(--surface-container-highest); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                        <span class="material-symbols-outlined" style="font-size: 3rem; color: var(--on-surface-variant)">{{ product.icon }}</span>
                    </div>
                    <h4 class="font-bold text-lg mb-1">{{ product.titleKey ? $t(product.titleKey) : product.title }}</h4>
                    <p class="text-sm text-on-surface-variant mb-4">{{ product.descKey ? $t(product.descKey) : product.desc }}</p>
                    
                    <div class="w-full mb-4" style="text-align: left;">
                        <div class="flex justify-between text-xs font-bold mb-1">
                            <span class="text-on-surface-variant">{{ $t('marketplace.current') }} {{ product.current }}</span>
                            <span :class="product.urgent ? 'text-secondary' : 'text-primary'">{{ product.urgent ? $t('marketplace.urgentTarget') : $t('marketplace.target') }} {{ product.target }}</span>
                        </div>
                        <div style="width: 100%; height: 4px; background-color: var(--surface-variant); border-radius: 2px;">
                            <div :style="{ width: Math.min(100, (product.current / product.target) * 100) + '%', backgroundColor: product.urgent ? 'var(--secondary)' : 'var(--primary)', height: '100%' }"></div>
                        </div>
                    </div>

                    <div class="w-full flex justify-between items-center mt-auto pt-4 border-t" style="border-color: var(--outline-variant);">
                        <span class="font-bold text-lg">\${{ product.price }}</span>
                        <button @click="addToCart(product)" class="btn btn-surface" style="padding: 0.5rem 1rem;">{{ $t('marketplace.addToCart') }}</button>
                    </div>
                </div>
            </section>

            <!-- ADD PRODUCT MODAL -->
            <div v-if="showAddModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 500px; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <h3 class="text-xl font-bold font-headline mb-2 flex items-center">
                        <span class="material-symbols-outlined mr-2" style="color: var(--primary);">library_add</span>
                        {{ $t('marketplace.addProduct') }}
                    </h3>
                    
                    <div>
                        <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.productName') }}</label>
                        <input type="text" v-model="newProduct.title" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                    </div>
                    
                    <div>
                        <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.productDesc') }}</label>
                        <textarea v-model="newProduct.desc" rows="3" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface); resize: vertical;"></textarea>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.price') }}</label>
                            <input type="number" v-model="newProduct.price" min="0" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.iconUrl') }}</label>
                            <input type="text" v-model="newProduct.icon" placeholder="e.g. checkroom, medication" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.currentAmount') }}</label>
                            <input type="number" v-model="newProduct.current" min="0" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                        <div>
                            <label class="text-sm font-bold block mb-1 text-on-surface-variant">{{ $t('marketplace.targetAmount') }}</label>
                            <input type="number" v-model="newProduct.target" min="1" style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid var(--outline); background: var(--surface-container-low); color: var(--on-surface);">
                        </div>
                    </div>

                    <div class="flex items-center gap-2 mt-2">
                        <input type="checkbox" id="urgentCheck" v-model="newProduct.urgent">
                        <label for="urgentCheck" class="text-sm font-bold" style="color: var(--secondary);">Urgent / 急缺</label>
                    </div>

                    <div class="flex gap-2 justify-end mt-4 pt-4" style="border-top: 1px solid var(--outline-variant);">
                        <button class="btn btn-surface" @click="showAddModal = false">{{ $t('marketplace.cancel') }}</button>
                        <button class="btn btn-primary-solid font-bold" @click="saveProduct">{{ $t('marketplace.save') }}</button>
                    </div>
                </div>
            </div>

            <!-- CART MODAL -->
            <div v-if="showCartModal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div class="card" style="width: 500px; max-height: 80vh; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2); overflow-y: auto;">
                    <div class="flex justify-between items-center border-b pb-4 mb-2" style="border-color: var(--outline-variant);">
                        <h3 class="text-xl font-bold font-headline flex items-center">
                            <span class="material-symbols-outlined mr-2" style="color: var(--primary);">shopping_cart</span>
                            {{ $t('marketplace.cartTitle') }}
                        </h3>
                        <button class="btn btn-surface p-1" style="line-height:1;" @click="showCartModal = false"><span class="material-symbols-outlined">close</span></button>
                    </div>

                    <div v-if="cartItems.length === 0" class="text-center py-8 text-on-surface-variant italic">
                        {{ $t('marketplace.cartEmpty') }}
                    </div>

                    <div v-else class="flex flex-col gap-3 mb-4">
                        <div v-for="item in groupedCartItems" :key="item.id" class="flex justify-between items-center p-3 rounded" style="background: var(--surface-container-highest); border: 1px solid var(--outline-variant);">
                            <div class="flex items-center gap-3">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--surface-container-lowest); display: flex; align-items: center; justify-content: center;">
                                    <span class="material-symbols-outlined" style="font-size: 1.5rem; color: var(--on-surface-variant)">{{ item.icon }}</span>
                                </div>
                                <div>
                                    <div class="font-bold text-on-surface">{{ item.titleKey ? $t(item.titleKey) : item.title }}</div>
                                    <div class="text-sm text-on-surface-variant">\${{ item.price }} x {{ item.quantity }}</div>
                                </div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="font-bold">\${{ item.price * item.quantity }}</span>
                                <button class="btn btn-surface p-1" style="color: var(--error); border: none;" @click="removeFromCart(item.id)">
                                    <span class="material-symbols-outlined">delete</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div v-if="cartItems.length > 0" class="flex justify-between items-center pt-4 mb-4" style="border-top: 1px solid var(--outline-variant);">
                        <span class="font-bold text-lg">{{ $t('marketplace.total') }}</span>
                        <span class="font-bold text-xl" style="color: var(--primary);">\${{ cartTotal }}</span>
                    </div>

                    <div class="flex gap-2 justify-end mt-4">
                        <button class="btn btn-surface" @click="showCartModal = false">{{ $t('marketplace.close') }}</button>
                        <button v-if="cartItems.length > 0" class="btn btn-primary-solid font-bold" @click="checkout">{{ $t('marketplace.checkout') }}</button>
                    </div>
                </div>
            </div>

        </div>
    `,
    data() {
        return {
            showAddModal: false,
            showCartModal: false,
            showSuccessMsg: false,
            showCartSuccessMsg: false,
            cartItems: [],
            newProduct: {
                title: '',
                desc: '',
                price: 0,
                icon: 'category',
                current: 0,
                target: 10,
                urgent: false
            },
            products: [
                {
                    id: 1,
                    icon: 'medication',
                    titleKey: 'marketplace.fleaPrevention',
                    descKey: 'marketplace.fleaDesc',
                    current: 12,
                    target: 30,
                    urgent: true,
                    price: 25
                },
                {
                    id: 2,
                    icon: 'kitchen',
                    titleKey: 'marketplace.puppyKibble',
                    descKey: 'marketplace.kibbleDesc',
                    current: 5,
                    target: 20,
                    urgent: false,
                    price: 40
                },
                {
                    id: 3,
                    icon: 'checkroom',
                    titleKey: 'marketplace.fleeceBlankets',
                    descKey: 'marketplace.blanketsDesc',
                    current: 45,
                    target: 50,
                    urgent: false,
                    price: 15
                }
            ]
        }
    },
    computed: {
        groupedCartItems() {
            const grouped = {};
            this.cartItems.forEach(item => {
                if (grouped[item.id]) {
                    grouped[item.id].quantity += 1;
                } else {
                    grouped[item.id] = { ...item, quantity: 1 };
                }
            });
            return Object.values(grouped);
        },
        cartTotal() {
            return this.cartItems.reduce((sum, item) => sum + item.price, 0);
        }
    },
    methods: {
        removeFromCart(productId) {
            const index = this.cartItems.findIndex(item => item.id === productId);
            if (index !== -1) {
                this.cartItems.splice(index, 1);
            }
        },
        checkout() {
            alert("Checkout process initiated! / 結帳流程已啟動！");
            this.cartItems = [];
            this.showCartModal = false;
        },
        addToCart(product) {
            this.cartItems.push(product);
            this.showCartSuccessMsg = true;
            setTimeout(() => {
                this.showCartSuccessMsg = false;
            }, 3000);
        },
        deleteProduct(index) {
            if (confirm("Are you sure you want to delete this item? / 確定要刪除此物資嗎？")) {
                this.products.splice(index, 1);
            }
        },
        saveProduct() {
            if (!this.newProduct.title) return;
            
            this.products.push({
                id: Date.now(),
                icon: this.newProduct.icon || 'category',
                title: this.newProduct.title,
                desc: this.newProduct.desc,
                current: this.newProduct.current,
                target: this.newProduct.target,
                urgent: this.newProduct.urgent,
                price: this.newProduct.price
            });
            
            this.showAddModal = false;
            this.showSuccessMsg = true;
            
            // Reset form
            this.newProduct = {
                title: '',
                desc: '',
                price: 0,
                icon: 'category',
                current: 0,
                target: 10,
                urgent: false
            };
            
            setTimeout(() => {
                this.showSuccessMsg = false;
            }, 3000);
        }
    }
};

export default DonationMarketplace;
