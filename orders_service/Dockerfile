FROM openjdk:17-jdk-slim

ARG JAR_FILE=target/orders_service-0.0.1-SNAPSHOT.jar
COPY ${JAR_FILE} app.jar

ENV SPRING_DATASOURCE_URL=jdbc:postgresql://orders-db:5432/orders
ENV SPRING_DATASOURCE_USERNAME=postgres
ENV SPRING_DATASOURCE_PASSWORD=postgresql

ENTRYPOINT ["java", "-jar", "/app.jar"]
