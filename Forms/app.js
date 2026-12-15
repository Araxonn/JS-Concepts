const form = document.querySelector("#registerForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.querySelector("#username").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const skills = document.querySelectorAll('input[name="skills"]:checked');
  const course = document.querySelector("#course");
  const textarea = document.querySelector('#textarea').value

  const selectedSkills = [];

  skills.forEach((skill) => {
    selectedSkills.push(skill.value);
  });

  console.log(username);
  console.log(email);
  console.log(password);
  console.log(gender.value);
  console.log(selectedSkills);
  console.log(course.value);
  console.log(textarea)
});

