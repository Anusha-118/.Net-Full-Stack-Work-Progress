
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentCard } from '../../components/student-card/student-card';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {

  students = [
    {
      id: 101,
      name: 'Ananya Sharma',
      department: 'CSE',
      image: 'https://i.pravatar.cc/300?img=47'
    },
    {
      id: 102,
      name: 'Rahul Verma',
      department: 'ECE',
      image: 'https://i.pravatar.cc/300?img=12'
    },
    {
      id: 103,
      name: 'Priya Reddy',
      department: 'IT',
      image: 'https://i.pravatar.cc/300?img=44'
    },
    {
      id: 104,
      name: 'Arjun Kumar',
      department: 'CSE',
      image: 'https://i.pravatar.cc/300?img=13'
    },
    {
      id: 105,
      name: 'Sneha Patel',
      department: 'ECE',
      image: 'https://i.pravatar.cc/300?img=45'
    },
    {
      id: 106,
      name: 'Kiran Rao',
      department: 'IT',
      image: 'https://i.pravatar.cc/300?img=14'
    }
  ];

  filteredStudents = [...this.students];
  selectedDepartment = 'All';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const department = params.get('department');

      this.selectedDepartment = department || 'All';

      if (department) {
        this.filteredStudents = this.students.filter(
          student => student.department === department
        );
      } else {
        this.filteredStudents = [...this.students];
      }
    });
  }
}
