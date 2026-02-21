<?php

namespace Database\Seeders;

use App\Models\SkillTemplate;
use Illuminate\Database\Seeder;

class SkillTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $skills = [
            ['name' => 'JavaScript', 'category' => 'Programmation'],
            ['name' => 'Python', 'category' => 'Programmation'],
            ['name' => 'Java', 'category' => 'Programmation'],
            ['name' => 'C++', 'category' => 'Programmation'],
            ['name' => 'C#', 'category' => 'Programmation'],
            ['name' => 'PHP', 'category' => 'Programmation'],
            ['name' => 'Ruby', 'category' => 'Programmation'],
            ['name' => 'Go', 'category' => 'Programmation'],
            ['name' => 'Rust', 'category' => 'Programmation'],
            ['name' => 'TypeScript', 'category' => 'Programmation'],
            ['name' => 'React', 'category' => 'Frameworks'],
            ['name' => 'Vue.js', 'category' => 'Frameworks'],
            ['name' => 'Angular', 'category' => 'Frameworks'],
            ['name' => 'Django', 'category' => 'Frameworks'],
            ['name' => 'Flask', 'category' => 'Frameworks'],
            ['name' => 'Laravel', 'category' => 'Frameworks'],
            ['name' => 'Spring Boot', 'category' => 'Frameworks'],
            ['name' => 'Node.js', 'category' => 'Frameworks'],
            ['name' => 'SQL', 'category' => 'Bases de données'],
            ['name' => 'MongoDB', 'category' => 'Bases de données'],
            ['name' => 'PostgreSQL', 'category' => 'Bases de données'],
            ['name' => 'Firebase', 'category' => 'Bases de données'],
            ['name' => 'HTML/CSS', 'category' => 'Web'],
            ['name' => 'Responsive Design', 'category' => 'Web'],
            ['name' => 'SEO', 'category' => 'Web'],
            ['name' => 'REST API', 'category' => 'Web'],
            ['name' => 'UI/UX Design', 'category' => 'Design'],
            ['name' => 'Figma', 'category' => 'Design'],
            ['name' => 'Adobe XD', 'category' => 'Design'],
            ['name' => 'Photoshop', 'category' => 'Design'],
            ['name' => 'Git', 'category' => 'DevOps'],
            ['name' => 'Docker', 'category' => 'DevOps'],
            ['name' => 'AWS', 'category' => 'Cloud'],
            ['name' => 'Machine Learning', 'category' => 'Data'],
            ['name' => 'Data Science', 'category' => 'Data'],
            ['name' => 'Cybersecurity', 'category' => 'Sécurité'],
        ];

        foreach ($skills as $skill) {
            SkillTemplate::firstOrCreate(['name' => $skill['name']], $skill);
        }
    }
}
