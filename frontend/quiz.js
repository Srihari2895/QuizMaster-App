export const quiz = {
    template: `
        <h2 style="left:10%;top:10%"> Quiz</h2>
        <div id="countdown" class="text-end text-primary">
            {{ countdownDisplay }}
        </div>
        <div>
            <div class="container mt-4">
                <div class="row">
                    <ol>
                        <li v-for="ques in quiz.questions" :key="ques.id">
                            <p>{{ ques.stmt }}</p>
                            <button type="button" class="btn btn-primary float-end" data-bs-toggle="modal" :data-bs-target="'#viewInfModal' + ques.id">View question</button>
                            <div class="modal fade" :id="'viewInfModal' + ques.id" tabindex="-1" aria-hidden="true">
                                <div class="modal-dialog modal-dialog-scrollable" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title">Question</h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form @submit.prevent="handleSubmit(ques.correct, ques.id)">
                                                <div class="form-check">
                                                <input class="form-check-input" type="radio" id="option1" :value="ques.opt1" v-model="selectedOption[ques.id]" :name="'question_' + ques.id">
                                                <label class="form-check-label" for="option1">
                                                    {{ ques.opt1 }}
                                                </label>
                                                </div>
                                                <div class="form-check">
                                                <input class="form-check-input" type="radio" id="option2" :value="ques.opt2" v-model="selectedOption[ques.id]" :name="'question_' + ques.id">
                                                <label class="form-check-label" for="option2">
                                                    {{ ques.opt2 }}
                                                </label>
                                                </div>
                                                <div class="modal-footer">
                                                    <button type="submit" class="btn btn-primary mt-3" data-bs-dismiss="modal">Submit</button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    </ol>
                </div>
            </div>
                <button type="button" @click="submit" class="btn btn-secondary">End quiz</button>
            </div>
        </div>
    `,

    data() {
        return {
            quiz: {},
            score: 0,
            count: 0,
            selectedOption: {},
            hoursFloat: 0, 
            countdownDisplay: "00:00:00",
            timer: null
        };
    },

    mounted() {
        this.user_quiz();
    },

    methods:
    {
        async startCountdown() {
            let totalSeconds = Math.floor(this.hoursFloat * 3600);
            this.timer = setInterval(() => {
                if (totalSeconds <= 0) {
                clearInterval(this.timer);
                this.countdownDisplay = "00:00:00";
                return;
                }
                const hours = Math.floor(totalSeconds / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const seconds = totalSeconds % 60;
                this.countdownDisplay =
                `${String(hours).padStart(2, '0')}:` +
                `${String(minutes).padStart(2, '0')}:` +
                `${String(seconds).padStart(2, '0')}`;
                totalSeconds -= 1;
            }, 1000);
        },
        async user_quiz() {
            await this.fetchQuiz();
            await this.startCountdown();
        },
        async fetchQuiz() {
            const res = await fetch("http://localhost:5000/getQuiz", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AuthToken"),
                },
                body: JSON.stringify({
                    "id": sessionStorage.getItem("qid"),
                })
            });
            if(res.ok) {
                const data = await res.json();
                for (let q of data["quizzes"]) {
                    this.quiz = q;
                    this.hoursFloat = q.duration;
                }
            }
        },
        async handleSubmit(cor,idx) {
            const x = idx;
            this.count += 1;
            console.log(this.selectedOption[x], cor);
            if(cor === this.selectedOption[x]) {
                this.score += 1;
            }
        },
        async submit() {
            const res = await fetch("http://localhost:5000/storeScore", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Auth-Token" : sessionStorage.getItem("AuthToken"),
                },
                body: JSON.stringify({
                    "uid": sessionStorage.getItem("uid"),
                    "qid": sessionStorage.getItem("qid"),
                    "score": this.score/this.count*100,
                })
            });
            if(res.ok) {
                const data = await res.json();
                this.$router.push("/dashboard");
            }
        }
    }
}