# Generated manually to fix model changes

from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0002_category_attempt_codingquestion_codingsubmission_and_more'),
    ]

    operations = [
        # Rename Attempt.date to created_at
        migrations.RenameField(
            model_name='attempt',
            old_name='date',
            new_name='created_at',
        ),
        # Change Attempt.score from FloatField to IntegerField with default
        migrations.AlterField(
            model_name='attempt',
            name='score',
            field=models.IntegerField(default=0),
        ),
        # Remove answers field and add total_questions
        migrations.RemoveField(
            model_name='attempt',
            name='answers',
        ),
        migrations.AddField(
            model_name='attempt',
            name='total_questions',
            field=models.IntegerField(default=0),
        ),
        # Rename Question.text to question_text
        migrations.RenameField(
            model_name='question',
            old_name='text',
            new_name='question_text',
        ),
        # Rename option fields
        migrations.RenameField(
            model_name='question',
            old_name='option1',
            new_name='option_a',
        ),
        migrations.RenameField(
            model_name='question',
            old_name='option2',
            new_name='option_b',
        ),
        migrations.RenameField(
            model_name='question',
            old_name='option3',
            new_name='option_c',
        ),
        migrations.RenameField(
            model_name='question',
            old_name='option4',
            new_name='option_d',
        ),
        # Change correct_option to correct_answer
        migrations.RenameField(
            model_name='question',
            old_name='correct_option',
            new_name='correct_answer',
        ),
        # Change correct_answer to CharField
        migrations.AlterField(
            model_name='question',
            name='correct_answer',
            field=models.CharField(max_length=10),
        ),
        # Make explanation optional
        migrations.AlterField(
            model_name='question',
            name='explanation',
            field=models.TextField(blank=True),
        ),
        # Add question_type field
        migrations.AddField(
            model_name='question',
            name='question_type',
            field=models.CharField(choices=[('MCQ', 'MCQ'), ('PROGRAM', 'Program-Based')], default='MCQ', max_length=20),
        ),
        # Rename CodingQuestion to CodingChallenge and update fields
        migrations.RenameModel(
            old_name='CodingQuestion',
            new_name='CodingChallenge',
        ),
        migrations.RenameModel(
            old_name='CodingSubmission',
            new_name='OldCodingSubmission',
        ),
        # Add title to CodingChallenge
        migrations.AddField(
            model_name='codingchallenge',
            name='title',
            field=models.CharField(default='Untitled', max_length=200),
            preserve_default=False,
        ),
        # Make category optional in CodingChallenge
        migrations.AlterField(
            model_name='codingchallenge',
            name='category',
            field=models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.CASCADE, to='api.category'),
        ),
    ]



