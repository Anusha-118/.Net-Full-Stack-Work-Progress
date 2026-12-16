
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails implements OnInit {

  student: any;

  students = [
    {
      id: 101,
      name: 'Ananya Sharma',
      department: 'CSE',
      image: 'https://i.pravatar.cc/300?img=47',
      email: 'ananya@example.com',
      year: '3rd Year',
      skills: 'Java, Python, Web Development'
    },
    {
      id: 102,
      name: 'Rahul Verma',
      department: 'ECE',
      image: 'https://i.pravatar.cc/300?img=12',
      email: 'rahul@example.com',
      year: '3rd Year',
      skills: 'Electronics, IoT, Embedded Systems'
    },
    {
      id: 103,
      name: 'Priya Reddy',
      department: 'IT',
      image: 'https://i.pravatar.cc/300?img=44',
      email: 'priya@example.com',
      year: '2nd Year',
      skills: 'HTML, CSS, JavaScript'
    },
    {
      id: 104,
      name: 'Arjun Kumar',
      department: 'CSE',
      image: 'https://i.pravatar.cc/300?img=13',
      email: 'arjun@example.com',
      year: '4th Year',
      skills: 'Angular, Java, SQL'
    },
    {
      id: 105,
      name: 'Sneha Patel',
      department: 'ECE',
      image: 'https://i.pravatar.cc/300?img=45',
      email: 'sneha@example.com',
      year: '3rd Year',
      skills: 'VLSI, Communication Systems'
    },
    {
      id: 106,
      name: 'Kiran Rao',
      department: 'IT',
      image: 'https://i.pravatar.cc/300?img=14',
      email: 'kiran@example.com',
      year: '4th Year',
      skills: 'React, Node.js, MongoDB'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      this.student = this.students.find(
        student => student.id === id
      );
    });
  }
}
