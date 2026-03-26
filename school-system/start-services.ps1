# Configurar entorno (ejecutar una vez por sesión)
$env:JAVA_HOME  = "C:\Program Files\Java\jdk1.8.0_202"
$env:MAVEN_HOME = "$env:USERPROFILE\maven\apache-maven-3.9.6"
$env:PATH       = "$env:MAVEN_HOME\bin;$env:JAVA_HOME\bin;" + $env:PATH

Write-Host "Java y Maven configurados." -ForegroundColor Green
Write-Host ""
Write-Host "Para arrancar cada servicio abre una terminal nueva y ejecuta:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1. Eureka Server:" -ForegroundColor Yellow
Write-Host "     cd backend\eureka-server ; mvn spring-boot:run"
Write-Host ""
Write-Host "  2. Auth Service:" -ForegroundColor Yellow
Write-Host "     cd backend\auth-service ; mvn spring-boot:run"
Write-Host ""
Write-Host "  3. Student Service:" -ForegroundColor Yellow
Write-Host "     cd backend\student-service ; mvn spring-boot:run"
Write-Host ""
Write-Host "  4. Enrollment Service:" -ForegroundColor Yellow
Write-Host "     cd backend\enrollment-service ; mvn spring-boot:run"
Write-Host ""
Write-Host "  5. Grade Service:" -ForegroundColor Yellow
Write-Host "     cd backend\grade-service ; mvn spring-boot:run"
Write-Host ""
Write-Host "  6. API Gateway:" -ForegroundColor Yellow
Write-Host "     cd backend\api-gateway ; mvn spring-boot:run"
Write-Host ""
Write-Host "Recuerda arrancarlos en ese orden." -ForegroundColor Cyan
