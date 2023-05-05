package club.yunzhi.eas;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class EasApplication {

	public static void main(String[] args) {
		SpringApplication.run(EasApplication.class, args);
	}

  @RequestMapping("eas")
  public String helloWorld() {
    return "Hello Spring";
  }

}
