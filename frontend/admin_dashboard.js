import { aNavbar } from "./admin_navbar.js";

export const adb = {
    template: `
        <div>
            <aNavbar />
        </div>
        <div class="rounded-box">
            <div class="row mb-4 d-flex justify-center">
                <h2 style="left:10%;top:10%"> Admin dashboard </h2>
            </div>
        </div>
        <div>
            <div>
                <p v-if="users.length">Current users:</p>
                <p v-else>No past records</p>
                <ul>
                    <li v-for="user in users" :key="user.id" class="box">
                        <span class="l-txt">{{ user.name }} | {{ user.qualification }}</span>
                        <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModal' + user.id">View</button>
                        <div class="modal fade" :id="'viewInfModal' + user.id" tabindex="-1" aria-hidden="true">
                            <div class="modal-dialog modal-dialog-scrollable" role="document">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title">{{ user.name }}</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div class="modal-body">
                                        <p>Name: {{ user.name }}</p>
                                        <p>Qualification: {{ user.qualification }}</p>
                                        <p>Email: {{ user.email }}</p>
                                        <p>DoB: {{ user.dob }}</p>
                                        <p>User status: {{ user.active }}</p>
                                        <p>Total Score: {{ user.score }}</p>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" @click="toggleUser(user.email)" class="btn btn-secondary" data-bs-dismiss="modal">Toggle status</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="container mt-4">
                <div class="row">
                    <div class="col-md-4 mb-4" v-for="sub in subjects" :key="sub.id">
                    <div class="card h-100">
                        <div class="card-body">
                        <h5 class="card-title">{{ sub.name }}</h5>
                        <p class="card-text">{{ sub.description }}</p>
                        <table v-if="sub.chaps.length">
                        <thead>
                        <tr>
                            <th>Chapter id</th>
                            <th>Chapter name</th>
                            <th>Description</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="chap in sub.chaps" :key="chap.id">
                            <td>{{ chap.id }}</td>
                            <td>{{ chap.name }}</td>
                            <td>{{ chap.description }}</td>
                        </tr>
                        </tbody>
                        </table>
                        <div>
                            <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModalAC'+sub.id">Add Chapter</button>
                            <div class="modal fade" :id="'viewInfModalAC'+sub.id" tabindex="-1" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-scrollable" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title">Add Chapter</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="cname">chapter name</label>
                                                    <input type="text" id="cname" class="form-control" v-model="cname"/>
                                                </div>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="cdesc">Description</label>
                                                    <input type="text" id="cdesc" class="form-control" v-model="cdesc"/>
                                                </div>
                                                <button @click="addChap(cname,cdesc,sub.id)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Add</button>
                                            </form>
                                        </div>
                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModalDC'+sub.id">Delete chapter</button>
                            <div class="modal fade" :id="'viewInfModalDC'+sub.id" tabindex="-1" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-scrollable" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title">Chapter del</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="cid">Chapter id</label>
                                                    <input type="text" id="cid" class="form-control" v-model="cid"/>
                                                </div>
                                                <button @click="delChap(cid)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Delete</button>
                                            </form>
                                        </div>
                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div>
                    <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#viewInfModalAS">Add subject</button>
                    <div class="modal fade" id="viewInfModalAS" tabindex="-1" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Add subject</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sname">Subject name</label>
                                            <input type="text" id="sname" class="form-control" v-model="sname"/>
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sdesc">Description</label>
                                            <input type="text" id="sdesc" class="form-control" v-model="sdesc"/>
                                        </div>
                                        <button @click="addSub(sname,sdesc)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Add</button>
                                    </form>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#viewInfModalES">Edit subject</button>
                    <div class="modal fade" id="viewInfModalES" tabindex="-1" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Add subject</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sid">Subject id</label>
                                            <input type="text" id="sid" class="form-control" v-model="sid"/>
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sname">Subject name</label>
                                            <input type="text" id="sname" class="form-control" v-model="sname"/>
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sdesc">Description</label>
                                            <input type="text" id="sdesc" class="form-control" v-model="sdesc"/>
                                        </div>
                                        <button @click="editSub(sid,sname,sdesc)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Add</button>
                                    </form>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#viewInfModalDS">Delete subject</button>
                    <div class="modal fade" id="viewInfModalDS" tabindex="-1" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Chapter del</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="sid">Subject id</label>
                                            <input type="text" id="sid" class="form-control" v-model="sid"/>
                                        </div>
                                        <button @click="delSub(sid)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Delete</button>
                                    </form>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    `,

    components: {
        aNavbar
    },

    data() {
        return {
            users: [],
            subjects: [],
            chapters: [],
            curChaps: [],
        };
    },

    mounted() {
        this.admin_dashboard();
    },

    methods:
    {
        async admin_dashboard() {
            const data = await fetch("http://localhost:5000/adminDashboard", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                }
            });
            console.log(data);
            if(data.ok) {
                const res = await data.json();
                this.users = res.users;
                console.log(this.users);
                await this.fetchSubs();
                await this.fetchChaps();
            }
            else {
                console.error("loading failed");
            }
        },
        async toggleUser(email) {
            const res = await fetch("http://localhost:5000/toggleUser", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "email" : email,
                })
            });
            await this.fetchUsers();
        },
        async fetchUsers() {
            const res = await fetch("http://localhost:5000/api/users", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                }
            });
            if (res.ok) {
                const data = await res.json();
                this.users = data.users;
            }
            else {
                console.log("no change");
            }
        },
        async fillChaps(sid) {
            const res = await fetch("http://localhost:5000/currentChapters", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "subId" : sid,
                })
            });
            if (res.ok) {
                const data = await res.json();
                this.curChaps = data.chaps;
            }
            else {
                console.log("no change");
            }
        },
        async fetchSubs() {
            const res = await fetch("http://localhost:5000/api/subjects", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                }
            });
            if (res.ok) {
                const data = await res.json();
                this.subjects = data.subjects;
                console.log(this.subjects);
            }
            else {
                console.log("no change");
            }
        },
        async addSub(name,desc) {
            const res = await fetch("http://localhost:5000/api/subjects", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "name": name,
                    "description": desc,
                })
            });
            if(res.ok) {
                await this.fetchSubs();
            }
        },
        async editSub(sid,sname,sdesc) {
            const res = await fetch("http://localhost:5000/api/subjects", {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "id" : sid,
                    "name": sname,
                    "description": sdesc,
                })
            });
            if (res.ok) {
                await this.fetchSubs();
            }
            else {
                console.log("no change");
            }
        },
        async delSub(sid) {
            const res = await fetch("http://localhost:5000/api/subjects", {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "id" : sid,
                })
            });
            if (res.ok) {
                await this.fetchSubs();
            }
            else {
                console.log("no change");
            }
        },
        async fetchChaps(sid) {
            const res = await fetch("http://localhost:5000/api/chapters?sid=${sid}", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                }
            });
            if (res.ok) {
                const data = await res.json();
                this.curChaps = data.chapters;
                console.log(this.curChaps);
            }
            else {
                console.log("no change");
            }
        },
        async addChap(name,desc,sid) {
            const res = await fetch("http://localhost:5000/api/chapters", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "name": name,
                    "description": desc,
                    "subjectId": sid,
                })
            });
            if(res.ok) {
                await this.fetchSubs();
            }
        },
        async delChap(cid) {
            const res = await fetch("http://localhost:5000/api/chapters", {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "id" : cid,
                })
            });
            if (res.ok) {
                await this.fetchSubs();
            }
            else {
                console.log("no change");
            }
        }
    }
}