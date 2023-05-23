package club.yunzhi.eas.startup;

import club.yunzhi.eas.entity.Roles;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.RoleRepository;
import club.yunzhi.eas.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;


/**
 * 初始化测试账户
 * 13900000000 / yunzhi
 */
@Component
public class InitUser implements ApplicationListener<ContextRefreshedEvent>, Ordered {
  public static int order = Integer.MIN_VALUE;
  private static final Logger logger = LoggerFactory.getLogger(InitUser.class);

  private final UserRepository userRepository;
  private final RoleRepository roleRepository;

  public InitUser(UserRepository userRepository, RoleRepository roleRepository) {
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
  }

  @Override
  public void onApplicationEvent(ContextRefreshedEvent contextRefreshedEvent) {

    Roles adminRole = this.roleRepository.save(new Roles(Roles.ROLE_ADMIN, "admin", "ROLE_ADMIN", 0));
    this.roleRepository.save(new Roles(Roles.ROLE_MANAGER, "dean", "ROLE_MANAGER", 1));
    this.roleRepository.save(new Roles(Roles.ROLE_TEACHER, "teacher", "ROLE_TEACHER", 2));
    this.roleRepository.save(new Roles(Roles.ROLE_STUDENT, "student", "ROLE_STUDENT", 3));

    logger.info("初始化用户");
    if (userRepository.count() == 0) {
      User user = new User();
      user.setName("zhangsan");
      user.setUsername("13900000000");
      user.setPassword("yunzhi");
      user.getRoles().add(adminRole);
      userRepository.save(user);
    }
  }

  @Override
  public int getOrder() {
    return order;
  }
}
