package club.yunzhi.eas.repository;

import club.yunzhi.eas.entity.User;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<User, Long>, JpaSpecificationExecutor<User> {
  User findByUsername(String username);
}
