# Stage 1: Build React + Vite Frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund
COPY frontend/ ./
RUN node ./node_modules/vite/bin/vite.js build

# Stage 2: Build & Extract Spring Boot 3.4 JAR (eliminates fat-JAR extraction overhead on startup)
FROM maven:3.9.9-eclipse-temurin-17 AS backend-build
WORKDIR /app/backend
COPY backend/pom.xml ./
RUN mvn -B dependency:go-offline
COPY backend/src ./src
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static
RUN mvn -B package -DskipTests && \
    java -Djarmode=tools -jar target/jobbridge-backend-1.0.0.jar extract --destination /app/extracted

# Stage 3: Minimal Fast-Boot JRE 17 Runtime
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=backend-build /app/extracted /app
ENV PORT=8080
ENV SPRING_PROFILES_ACTIVE=local
EXPOSE 8080
ENTRYPOINT ["sh", "-c", "java -XX:TieredStopAtLevel=1 -XX:+UseSerialGC -Xmx320m -Xss512k -Djava.security.egd=file:/dev/./urandom -Dserver.port=${PORT:-8080} -jar /app/jobbridge-backend-1.0.0.jar"]
