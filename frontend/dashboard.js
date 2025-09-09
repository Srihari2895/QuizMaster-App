import { navbar } from './navbar.js';

export const db = {
    template: `
        <div>
            <navbar />
        </div>
        <div class="card p-4 shadow-sm">
            <div class="row mb-3">
                <div class="col-md-6">
                <h2>Welcome aboard, {{ name }}</h2>
                </div>
                <div class="col-md-6 text-md-end">
                <h3>{{ qualification }}</h3>
                </div>
            </div>
            <div class="d-flex justify-content-between align-items-center">
                <div>
                <h3 class="mb-2">{{ email }}</h3>
                <h4 class="mb-0">{{ dob }}</h4>
                </div>
                <button @click="exportData" class="btn btn-primary">Download</button>
            </div>
            </div>
        <div>
            <p v-if="results.length">Past results:</p>
            <p v-else>No past records</p>
            <ul>
                <li v-for="result in results" :key="result.id" style="right:10%; width: 60% ">
                    <div class="d-flex justify-content-between align-items-center my-2">
                        <span class="l-txt">Quiz id: {{ result.quiz_id }} | Sore: {{ result.score }}</span>
                        <button type="button" class="btn btn-primary" data-bs-toggle="modal" :data-bs-target="'#viewInfModal'+result.id">View</button>
                        <div class="modal fade" :id="'viewInfModal'+result.id" tabindex="-1" role="dialog" aria-labelledby="view" aria-hidden="true" style="color: black;">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="title">Quiz {{ result.id }} Summary</h5>
                                <button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                            </div>
                            <div class="modal-body">
                                <p>Attended by: {{ name }}</p>
                                <p>subject id: {{ result.subject_id }}</p>
                                <p>subject name: {{ result.subject_name }}</p>
                                <p>Attempted at: {{ result.timestamp }}</p>
                                <p>total score: {{ result.score }}</p>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div class="progress mt-3">
                    <div class="progress-bar" role="progressbar" :style="{ width: result.score + '%' }" :aria-valuenow="result.score" aria-valuemin="0" aria-valuemax="100">
                        {{ result.score }}%
                    </div>
                    </div>
                </li>
            </ul>
        </div>
    `,

    components: {
        navbar
    },

    data() {
        return {
            name: "",
            qualification: "",
            email: "",
            dob: "",
            results: [],
        };
    },

    mounted() {
        this.dashboard();
    },

    methods:
    {
        async dashboard() {
            const data = await fetch("http://localhost:5000/dashboard", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AuthToken"),
                }
            });
            console.log(data);
            if(data.ok) {
                const res = await data.json();
                sessionStorage.setItem("uid", res["id"]);
                console.log(this.name);
                this.name = res["name"];
                console.log(this.name);
                this.qualification = res.qualification;
                this.email = res.email;
                this.dob = res.dob;
                this.results = res.result;
                console.log("dashboard loaded");
            }
            else {
                console.error("loading failed");
            }
        },
        async exportData() {
            const response = await fetch("/export-csv", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AuthToken"),
                }
            });

            const data = await response.json();
            alert(data.status);
        }
    }
}