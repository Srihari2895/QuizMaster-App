import { aNavbar } from "./admin_navbar.js";

export const adq = {
    template: `
        <div>
            <aNavbar />
        </div>
        <h2 style="position:absolute; left:10%;top:10%"> Quizzes </h2>
        <form class="d-flex">
            <input class="form-control me-2" type="search" placeholder="Search quiz id" aria-label="Search" v-model="sch"/>
            <button @click="search" class="btn btn-outline-success" type="submit">Search</button>
        </form>
        <div>
            <div class="container mt-4">
                <div class="row">
                    <div class="col-md-6 mb-6" v-for="quiz in quizzes" :key="quiz.id">
                    <div class="card h-auto">
                        <div class="card-body">
                        <h5 class="card-title">Quiz Id-{{ quiz.id }}</h5>
                        <h6 class="card-text">From: {{ quiz.chapterName }}</h6>
                        <p class="card-text">Date of quiz: {{ quiz.date }}</p>
                        <p class="card-text">Duration: {{ quiz.duration }}</p>
                        <table v-if="quiz.questions.length">
                        <thead>
                        <tr>
                            <th>Question id</th>
                            <th>Question Statement</th>
                            <th>Option1</th>
                            <th>Option2</th>
                            <th>Correct ans.</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="ques in quiz.questions" :key="ques.id">
                            <td>{{ ques.id }}</td>
                            <td>{{ ques.stmt }}</td>
                            <td>{{ ques.opt1 }}</td>
                            <td>{{ ques.opt2 }}</td>
                            <td>{{ ques.correct }}</td>
                        </tr>
                        </tbody>
                        </table>
                        <div>
                            <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModalAC'+quiz.id">Add Question</button>
                            <div class="modal fade" :id="'viewInfModalAC'+quiz.id" tabindex="-1" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-scrollable" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title">Add Question</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="qstmt">Statement</label>
                                                    <input type="text" id="qstmt" class="form-control" v-model="qstmt"/>
                                                </div>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="opt1">Option1</label>
                                                    <input type="text" id="opt1" class="form-control" v-model="opt1"/>
                                                </div>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="opt2">Option2</label>
                                                    <input type="text" id="opt2" class="form-control" v-model="opt2"/>
                                                </div>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="corr">Correct answer</label>
                                                    <input type="text" id="corr" class="form-control" v-model="corr"/>
                                                </div>
                                                <button @click="addQues(qstmt,opt1,opt2,corr,quiz.id)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Add</button>
                                            </form>
                                        </div>
                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModalDC'+quiz.id">Delete question</button>
                            <div class="modal fade" :id="'viewInfModalDC'+quiz.id" tabindex="-1" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-scrollable" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title">Question del</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form>
                                                <div data-mdb-input-init class="form-outline mb-4">
                                                    <label class="form-label" for="qid">Question id</label>
                                                    <input type="text" id="qid" class="form-control" v-model="qid"/>
                                                </div>
                                                <button @click="delQues(qid)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Delete</button>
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
                    <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#viewInfModalAQ">Add Quiz</button>
                    <div class="modal fade" id="viewInfModalAQ" tabindex="-1" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Add Quiz</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="cid">Chapter id</label>
                                            <input type="text" id="cid" class="form-control" v-model="cid"/>
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="doq">Date of Quiz</label>
                                            <input type="date" id="doq" class="form-control" v-model="doq" />
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="dur">Duration</label>
                                            <input type="text" id="dur" class="form-control" v-model="dur"/>
                                        </div>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="rem">Remarks</label>
                                            <input type="text" id="rem" class="form-control" v-model="rem"/>
                                        </div>
                                        <button @click="addQuiz(cid,doq,dur,rem)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Add</button>
                                    </form>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#viewInfModalDQ">Delete Quiz</button>
                    <div class="modal fade" id="viewInfModalDQ" tabindex="-1" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-scrollable" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Quiz del</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form>
                                        <div data-mdb-input-init class="form-outline mb-4">
                                            <label class="form-label" for="quid">Quiz id</label>
                                            <input type="text" id="quid" class="form-control" v-model="quid"/>
                                        </div>
                                        <button @click="delQuiz(quid)" type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Delete</button>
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
            quizzes: [],
            sch: "",
        };
    },

    mounted() {
        this.admin_quiz();
    },

    methods:
    {
        async admin_quiz() {
            await this.fetchQuiz();
        },
        async fetchQuiz() {
            const data = await fetch("http://localhost:5000/api/quizzes", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                }
            });
            if(data.ok) {
                const res = await data.json();
                this.quizzes = res.quizzes;
                console.log(this.quizzes);
            }
            else {
                console.error("loading failed");
            }
        },
        async addQuiz(cid,doq,dur,rem) {
            const res = await fetch("http://localhost:5000/api/quizzes", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "chapterId": cid,
                    "dateOfQuiz": doq,
                    "timeDuration": dur,
                    "remarks": rem,
                })
            });
            if(res.ok) {
                await this.fetchQuiz();
            }
        },
        async delQuiz(qid) {
            const res = await fetch("http://localhost:5000/api/quizzes", {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "id": qid,
                })
            });
            if(res.ok) {
                await this.fetchQuiz();
            }
        },
        async addQues(qstmt,opt1,opt2,corr,qid) {
            const res = await fetch("http://localhost:5000/api/questions", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "quizId": qid,
                    "questionStatement": qstmt,
                    "option1": opt1,
                    "option2": opt2,
                    "correct": corr,
                })
            });
            if(res.ok) {
                await this.fetchQuiz();
            }
        },
        async delQues(qid) {
            const res = await fetch("http://localhost:5000/api/questions", {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                },
                body: JSON.stringify({
                    "id": qid,
                })
            });
            if(res.ok) {
                await this.fetchQuiz();
            }
        },
        async search() {
            console.log(this.sch);
            if(this.sch === "") {
                await this.fetchQuiz();
            }
            else {
                const res = await fetch("http://localhost:5000/getQuiz", {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "Auth-Token" : sessionStorage.getItem("AdminAuthToken"),
                    },
                    body: JSON.stringify({
                        "id": this.sch,
                    })
                });
                if(res.ok) {
                    const data = await res.json();
                    this.quizzes = data.quizzes;
                }
            }
        }
    }
}