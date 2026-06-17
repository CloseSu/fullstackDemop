import { defineStore } from 'pinia';

export type UserRole = 'admin' | 'staff' | 'volunteer' | 'guest' | '';

export interface AuthState {
  isLoggedIn: boolean;
  username: string;
  role: UserRole;
}

const defaultState: AuthState = {
  isLoggedIn: false,
  username: '',
  role: ''
};

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({ ...defaultState }),
  actions: {
    login(username: UserRole) {
      this.isLoggedIn = true;
      this.username = username;
      this.role = username;
    },
    logout() {
      this.$patch(defaultState);
    }
  }
});
