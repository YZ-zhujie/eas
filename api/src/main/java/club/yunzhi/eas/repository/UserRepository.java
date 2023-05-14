package club.yunzhi.eas.repository;

import club.yunzhi.eas.entity.User;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface UserRepository extends CrudRepository<User, Long>, JpaSpecificationExecutor<User> {
  List<User> findAllByNameContains(String name);
  User findByUsername(String username);
}
