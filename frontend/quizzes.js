import { navbar } from "./navbar.js";

export const quizzes = {
    template: `
        <div>
            <navbar />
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
                        <button type="button" @click="attend(quiz.id)" class="btn btn-primary">View</button>
                    </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    `,

    components: {
        navbar
    },

    data() {
        return {
            quizzes: [],
            sch: "",
        };
    },

    mounted() {
        this.user_quiz();
    },

    methods:
    {
        async user_quiz() {
            await this.fetchQuiz();
        },
        async fetchQuiz() {
            const data = await fetch("http://localhost:5000/api/quizzes", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AuthToken"),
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
                        "Auth-Token" : sessionStorage.getItem("AuthToken"),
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
        },
        async attend(qid) {
            sessionStorage.setItem("qid",qid);
            this.$router.push('/attendQuiz');
        }
    }
}