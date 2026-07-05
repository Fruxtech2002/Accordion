const questionbox = document.querySelector('.box-grid')
const AllAnswer = document.querySelectorAll('.answer')

questionbox.addEventListener('click', (e)=>{
  const Clickedquestion =  e.target.closest('.question');
   if (!Clickedquestion)  return;
   const questionID = Clickedquestion.dataset.id;
   
    const MatchingAnswer = document.querySelector(`.answer[id="${questionID}"]`)
    if (!MatchingAnswer) return

    const isAlreadyOpen = !MatchingAnswer.classList.contains('answer-hidden')

    console.log(isAlreadyOpen)

    AllAnswer.forEach(answer => {
        answer.classList.add('answer-hidden')
    });

    if(!isAlreadyOpen) {
        MatchingAnswer.classList.remove('answer-hidden')
    }
})
