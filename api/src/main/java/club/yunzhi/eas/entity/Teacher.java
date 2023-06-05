package club.yunzhi.eas.entity;

import com.fasterxml.jackson.annotation.JsonView;

import javax.persistence.*;

/**
 * 教师实体
 */
@Entity
public class Teacher {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  protected Long id;

  /**
   * 用户
   */
  @OneToOne
  @JsonView(UserJsonView.class)
  private User user;

  @Column(nullable = false)
  @JsonView(NumberJsonView.class)
  private String number;

  public User getUser() {
    return user;
  }

  public Teacher() {
  }

  public Teacher(User user) {
    this.user = user;
  }

  public void setUser(User user) {
    this.user = user;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getNumber() {
    return number;
  }

  public void setNumber(String number) {
    this.number = number;
  }

  public interface UserJsonView {
  }

  public interface NumberJsonView {
  }
}
