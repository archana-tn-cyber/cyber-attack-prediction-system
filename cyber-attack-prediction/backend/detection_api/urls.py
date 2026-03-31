from django.urls import path
from . import views

urlpatterns = [
    # System endpoints
    path('status/', views.system_status, name='system-status'),
    path('dashboard/', views.dashboard_data, name='dashboard-data'),
    path('predict/', views.predict_attack, name='predict-attack'),
    path('history/', views.traffic_history, name='traffic-history'),
    path('statistics/', views.attack_statistics, name='attack-statistics'),
]