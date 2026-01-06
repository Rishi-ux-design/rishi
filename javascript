<form id="getform" autocomplete="off">
  <label>
    Name:
    <input type="text" name="name" required>
  </label>

  <label>
    Email:
    <input type="email" name="email" required>
  </label>

  <label>
    Message:
    <textarea name="message" required></textarea>
  </label>

  <button type="submit">Send</button>
</form>

<script>
document.getElementById("getform").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = new FormData(form);

  try {
    const response = await fetch("https://getform.io/f/bxovznza", {
      method: "POST",
      body: data,
    });

    if (response.ok) {
      alert("Thanks! Your info was submitted successfully.");
      form.reset();
    } else {
      alert("Submission failed. Try again.");
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
});
</script>
