package club.yunzhi.eas.repository;

import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;

import javax.persistence.criteria.*;
import java.util.List;

/**
 * 教师仓库.
 */
public interface TeacherRepository extends CrudRepository<Teacher, Long>, JpaSpecificationExecutor<Teacher>  {
  List<Teacher> findAll();

  /**
   * 根据user中name查询教师信息(模糊查询)
   * @param name          教师姓名
   * @param pageable      分页信息
   * @return              教师数据
   */
  default Page<Teacher> findAllByName(String name, Pageable pageable) {
    Specification<Teacher> specification = new Specification<Teacher>() {
      @Override
      public Predicate toPredicate(Root<Teacher> root, CriteriaQuery<?> criteriaQuery, CriteriaBuilder criteriaBuilder) {
        Join<User, Teacher> join = root.join("user", JoinType.LEFT);
        return criteriaBuilder.like(join.get("name"), "%" + name + "%");
      }
    };
    return this.findAll(specification, pageable);
  }

  Teacher findByUser(User user);
}
