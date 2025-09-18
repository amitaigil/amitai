from django.db import models

# Create your models here.
class Profile(models.Model):
    user = models.OneToOneField('auth.User', on_delete=models.CASCADE)
    password = models.CharField(max_length=128)
    rank = models.IntegerField(default=1)  # default rank is 1