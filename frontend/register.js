export const register = {
    template: `
        <div>
            <div style="position: absolute; width: 30%; height: 100%; top: 10%; left: 40%;">
                <form>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="text" id="fullname" class="form-control" v-model="fullname"/>
                        <label class="form-label" for="fullname">Full name</label>
                    </div>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="text" id="qualification" class="form-control" v-model="qualification"/>
                        <label class="form-label" for="qualification">Qualification</label>
                    </div>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="date" id="dob" class="form-control" v-model="dob" />
                        <label class="form-label" for="dob">Date of Birth</label>
                    </div>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="email" id="email" class="form-control" v-model="email"/>
                        <label class="form-label" for="email">Email address</label>
                    </div>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="password" id="password" class="form-control" v-model="password"/>
                        <label class="form-label" for="password">Password</label>
                    </div>
                    <div data-mdb-input-init class="form-outline mb-4">
                        <input type="password" id="password2" class="form-control" v-model="password2"/>
                        <label class="form-label" for="password2">Re-enter Password</label>
                    </div>
                    <button @click="register" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Sign up</button>
                    <div class="text-center">
                        <p class="mt-3">
                            Have an account?
                            <router-link to="/login" class="text-primary">Login</router-link>
                        </p>
                    </div>
                </form>
                <p v-if="invalid" style="color: red;">{{ invalid }}</p>
            </div>
        </div>
        `,

    data() {
        return {
            fullname: "",
            qualification: "",
            dob: "",
            email: "",
            password: "",
            password2: "",
            invalid:"",
        };
    },

    methods:
    {
        async register() {
            if (this.password === this.password2) {
                const res = await fetch("http://localhost:5000/register", {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ 
                        "fullname" : this.fullname,
                        "qualification" : this.qualification,
                        "dob" : this.dob,
                        "email" : this.email,
                        "password" : this.password
                    })
                });
                const data = await res.json();
                if (res.ok) {
                    console.log("Registration successful:", data);
                    this.$router.push('/login');
                }
                else {
                console.error("Registration failed");
                this.invalid = data.message
                }
            }
            else {
                this.invalid = "Both passwords dont match"
            }
        }
    },
}