from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Job, JobApplication
from .serializers import JobSerializer

@api_view(["GET"])
def job_list(request):
    jobs = Job.objects.all()
    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def apply_job(request):
    
    job_id = request.POST.get("job")
    name = request.POST.get("name")
    phone = request.POST.get("phone")
    email = request.POST.get("email")
    resume = request.FILES.get("resume")

    if not all([job_id, name, phone, email, resume]):
        return Response(
            {"error": "All fields are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response(
            {"error": "Job not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    JobApplication.objects.create(
        job=job,
        name=name,
        phone=phone,
        email=email,
        resume=resume
    )

    return Response(
        {"message": "Job applied successfully"},
        status=status.HTTP_201_CREATED
    )