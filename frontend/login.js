export const login = {
    template: `
        <h1>User Login</h1>
        <div style="position: absolute; width: 30%; height: 60%; top: 30%; left: 60%;">
            <form>
                <div data-mdb-input-init class="form-outline mb-4">
                    <input type="email" id="email" class="form-control" v-model="email"/>
                    <label class="form-label" for="form2Example1">Email address</label>
                </div>
                <div data-mdb-input-init class="form-outline mb-4">
                    <input type="password" id="password" class="form-control" v-model="password"/>
                    <label class="form-label" for="form2Example2">Password</label>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <router-link to="/fpwd" class="text-primary">Forgot Password?</router-link>
                    </div>
                </div>
                <button @click="login" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Sign in</button>
                <div class="text-center">
                    <p class="mt-3">
                        Don't have an account? <router-link to="/register" class="text-primary">Register</router-link>
                    </p>
                </div>
            </form>
            <router-link to="/adminLogin" class="text-primary">Login as Admin</router-link>
            <p v-if="invalid" style="color: red;">{{ invalid }}</p>
        </div>
        `,

    data() {
        return {
            email: "",
            password: "",
            invalid:"",
        };
    },

    methods:
    {
        async login() {
            const e = this.email
            const p = this.password
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    "email" : e,
                    "password" : p
                })
            });
            const data = await res.json();
            if (res.ok) {
                console.log("Login successful:", data);
                sessionStorage.setItem("AuthToken", data["token"]);
                this.$router.push('/dashboard');
            }
            else {
              console.error("Login failed");
              this.invalid = data.message
            }
        }
    },
}