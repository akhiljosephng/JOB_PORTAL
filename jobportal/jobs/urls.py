from django.urls import path
from .views import job_list, apply_job

urlpatterns = [
    path("jobs/", job_list),
    path("apply-job/", apply_job),
]
