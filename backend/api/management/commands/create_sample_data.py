"""
Django management command to create sample data
Usage: python manage.py create_sample_data
"""

from django.core.management.base import BaseCommand
from api.models import Category, Question

class Command(BaseCommand):
    help = 'Creates sample categories and questions for testing'

    def handle(self, *args, **options):
        # Create categories
        python_cat, _ = Category.objects.get_or_create(
            name="Python Programming",
            defaults={"description": "Test your Python programming knowledge"}
        )
        
        javascript_cat, _ = Category.objects.get_or_create(
            name="JavaScript Fundamentals",
            defaults={"description": "JavaScript basics and concepts"}
        )
        
        django_cat, _ = Category.objects.get_or_create(
            name="Django Framework",
            defaults={"description": "Django web framework questions"}
        )
        
        # Python Questions
        questions_data = [
            {
                "category": python_cat,
                "question_text": "What is the output of print(2 + 2)?",
                "option_a": "3",
                "option_b": "4",
                "option_c": "5",
                "option_d": "6",
                "correct_answer": "B",
                "explanation": "2 + 2 equals 4",
                "question_type": "MCQ"
            },
            {
                "category": python_cat,
                "question_text": "Which keyword is used to define a function in Python?",
                "option_a": "func",
                "option_b": "def",
                "option_c": "function",
                "option_d": "define",
                "correct_answer": "B",
                "explanation": "The 'def' keyword is used to define functions in Python",
                "question_type": "MCQ"
            },
            {
                "category": python_cat,
                "question_text": "What does len() function return?",
                "option_a": "The last element",
                "option_b": "The length of a sequence",
                "option_c": "The first element",
                "option_d": "The sum of elements",
                "correct_answer": "B",
                "explanation": "len() returns the number of items in an object",
                "question_type": "MCQ"
            },
            {
                "category": javascript_cat,
                "question_text": "Which method is used to add an element to the end of an array?",
                "option_a": "push()",
                "option_b": "pop()",
                "option_c": "shift()",
                "option_d": "unshift()",
                "correct_answer": "A",
                "explanation": "push() adds elements to the end of an array",
                "question_type": "MCQ"
            },
            {
                "category": javascript_cat,
                "question_text": "What is the result of typeof null in JavaScript?",
                "option_a": "null",
                "option_b": "undefined",
                "option_c": "object",
                "option_d": "boolean",
                "correct_answer": "C",
                "explanation": "typeof null returns 'object' (this is a known JavaScript quirk)",
                "question_type": "MCQ"
            },
            {
                "category": django_cat,
                "question_text": "What command is used to create a new Django project?",
                "option_a": "django new project",
                "option_b": "django-admin startproject",
                "option_c": "django create project",
                "option_d": "python django new",
                "correct_answer": "B",
                "explanation": "django-admin startproject is the command to create a new Django project",
                "question_type": "MCQ"
            },
            {
                "category": django_cat,
                "question_text": "What is the default database used by Django?",
                "option_a": "PostgreSQL",
                "option_b": "MySQL",
                "option_c": "SQLite",
                "option_d": "MongoDB",
                "correct_answer": "C",
                "explanation": "SQLite is the default database in Django",
                "question_type": "MCQ"
            },
        ]
        
        # Create questions
        created_count = 0
        for q_data in questions_data:
            question, created = Question.objects.get_or_create(
                question_text=q_data["question_text"],
                defaults=q_data
            )
            if created:
                created_count += 1
        
        self.stdout.write(
            self.style.SUCCESS(
                f'✅ Successfully created sample data!\n'
                f'   - Categories: {Category.objects.count()}\n'
                f'   - Questions: {Question.objects.count()} ({created_count} new)'
            )
        )



