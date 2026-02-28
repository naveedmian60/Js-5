 // Constructor Function for Users
    function User(first, last, email, dob) {
        this.firstName = first;
        this.lastName = last;
        this.email = email;
        this.dob = dob;
    }

    const users = []; // Array to store user objects

    function writeOutput(content) {
        document.getElementById('output').innerHTML = content;
    }

    function clearOutput() {
        writeOutput('');
    }

    // Button Logic
    function showImage() {
        writeOutput('<img src="https://via.placeholder.com/100" alt="Placeholder">');
    }

    function showTable() {
        let table = '<table border="1"><tr><th>Name</th><th>Email</th></tr>';
        users.forEach(u => {
            table += `<tr><td>${u.firstName} ${u.lastName}</td><td>${u.email}</td></tr>`;
        });
        table += '</table>';
        writeOutput(table);
    }

    function printUsers() {
        console.log(users);
        writeOutput("Users printed in console (Press F12 to view)");
    }

    function addUser() {
        const first = document.getElementById('fname').value;
        const last = document.getElementById('lname').value;
        const email = document.getElementById('email').value;
        const dob = document.getElementById('dob').value;

        if(first && last && email) {
            const newUser = new User(first, last, email, dob);
            users.push(newUser);
            writeOutput(`User ${first} ${last} added!`);
        } else {
            writeOutput("Please fill in all fields.");
        }
    }