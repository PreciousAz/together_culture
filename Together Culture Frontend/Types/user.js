class User{
    constructor(name, email, phone, username, password,dob,interest,membership,request) {
        this.id = this.generateUserId();
        this.name = name;
        this.email = this.validateEmail(email) ? email : null;
        this.phone = phone;
        this.username = username;
        this.password = password;
        this.createdAt = new Date();
        this.interest = interest;
        this.membership = membership;
        this.dob = dob;
        this.request = request;
    }

    // Generate a Unique User ID
    generateUserId() {
        return Math.floor(Math.random() * 1000000);
    }

    // Validate Email Format
    validateEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

    // Update User Details
    updateUser(details) {
        if (details.name) this.name = details.name;
        if (details.email && this.validateEmail(details.email)) this.email = details.email;
        if (details.phone) this.phone = details.phone;
        if (details.username) this.username = details.username;
        if (details.password) this.password = this.encryptPassword(details.password);
    }

    // Display User Info
    getUserInfo() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone,
            username: this.username,
            createdAt: this.createdAt.toLocaleString(),
            interest: this.interest,
            membership: this.membership,
            dob:this.dob,
            request: this.request,
        };
    }
}
