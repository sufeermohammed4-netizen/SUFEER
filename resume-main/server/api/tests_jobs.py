from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from .models import Job

class JobCRUDTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='testrecruiter', password='password123')
        self.client.force_authenticate(user=self.user)
        self.job_data = {
            "title": "Software Engineer",
            "company": "Test Corp",
            "description": "Develop stuff."
        }
        self.job = Job.objects.create(**self.job_data)

    def test_create_job(self):
        response = self.client.post('/api/jobs/', self.job_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Job.objects.count(), 2)

    def test_list_jobs(self):
        response = self.client.get('/api/jobs/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_retrieve_job(self):
        response = self.client.get(f'/api/jobs/{self.job.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], self.job_data['title'])

    def test_update_job(self):
        updated_data = {"title": "Senior Software Engineer", "company": "Test Corp", "description": "Develop more stuff."}
        response = self.client.put(f'/api/jobs/{self.job.id}/', updated_data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.job.refresh_from_db()
        self.assertEqual(self.job.title, "Senior Software Engineer")

    def test_delete_job(self):
        response = self.client.delete(f'/api/jobs/{self.job.id}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Job.objects.count(), 0)
