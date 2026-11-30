package com.regipaw.backend;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class RegiPawApplicationTests {

  @Autowired
  private TestRestTemplate restTemplate;

  @Test
  void contextLoadsAndConnectsToMysql() {
    ResponseEntity<Map> res = restTemplate.getForEntity("/api/health", Map.class);
    assertThat(res.getStatusCode()).isEqualTo(HttpStatus.OK);
    assertThat(res.getBody()).isNotNull();
    assertThat(res.getBody().get("ok")).isEqualTo(true);
    assertThat(res.getBody().get("backend")).isEqualTo("spring-boot");
    assertThat(res.getBody().get("database")).isEqualTo("regipaw_db");
  }
}
