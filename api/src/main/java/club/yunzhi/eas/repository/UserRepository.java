package club.yunzhi.eas.repository;

import club.yunzhi.eas.entity.User;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends CrudRepository<User, Long>, JpaSpecificationExecutor<User> {
  /**
   * 根据用户名查询用户
   */
  Optional<User> findByUsername(String username);
}
