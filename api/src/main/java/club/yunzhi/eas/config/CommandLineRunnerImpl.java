package club.yunzhi.eas.config;

import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class CommandLineRunnerImpl implements CommandLineRunner {
  private final Logger logger = LoggerFactory.getLogger(this.getClass());
  private final UserRepository userRepository;

  @Autowired
  public CommandLineRunnerImpl(UserRepository userRepository) {
      this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {

      User user = new User();
      //角色为系统管理员
      Short identity = (short) 0;
      String password = "yunzhi";
      user.setUsername("13900000000");
      user.setName("admin");
      user.setPassword(password);
//      user.setPassword(Encoder.getMD5Result(password));
      user.setIdentity(identity);
      this.userRepository.save(user);
    }
}
