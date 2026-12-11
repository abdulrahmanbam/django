from django.db import models

# Create your models here.
class User(models.Model):
    age = models.IntegerField()
    name = models.CharField(max_length=20)

    '''
    name = models.CharField(max_length=100) #its built in
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)
    '''
    def __str__(self):
        return self.name