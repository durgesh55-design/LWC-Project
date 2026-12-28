import { LightningElement } from 'lwc';

export default class StudentManagement extends LightningElement {

    studentName = '';
    studentEmail = '';
    searchKey = '';

    students = [
        {
            id: 1,
            name: 'Rahul',
            email: 'rahul@gmail.com'
        },
        {
            id: 2,
            name: 'Amit',
            email: 'amit@gmail.com'
        }
    ];

    handleNameChange(event) {
        this.studentName = event.target.value;
    }

    handleEmailChange(event) {
        this.studentEmail = event.target.value;
    }

    addStudent() {

        if (!this.studentName || !this.studentEmail) {
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: this.studentName,
            email: this.studentEmail
        };

        this.students = [...this.students, newStudent];

        this.studentName = '';
        this.studentEmail = '';
    }

    handleSearch(event) {
        this.searchKey = event.target.value.toLowerCase();
    }

    get filteredStudents() {

        return this.students.filter(student =>
            student.name.toLowerCase().includes(this.searchKey)
        );

    }

    deleteStudent(event) {

        const studentId = Number(event.target.dataset.id);

        this.students = this.students.filter(
            student => student.id !== studentId
        );

    }
}
