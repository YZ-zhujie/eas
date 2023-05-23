package club.yunzhi.eas.service;

import club.yunzhi.eas.entity.Roles;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService, UserDetailsService  {
  private final Logger logger = LoggerFactory.getLogger(this.getClass());

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  public User getByUsername(String username) {
    return this.userRepository.findByUsername(username).orElseThrow(EntityNotFoundException::new);
  }

  @Override
  public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
    User user = this.userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("用户不存在"));
    // 设置用户角色
    List<SimpleGrantedAuthority> authorities = new ArrayList<>();
    for (Roles role: user.getRoles()) {
      authorities.add(new SimpleGrantedAuthority(role.getValue()));
    }
    return new UserDetail(user, authorities);
//    return new org.springframework.security.core.userdetails.User(username, user.getPassword(), authorities);
  }


  @Override
  public Optional<User> getCurrentAuditor() {
    logger.debug("获取用户认证信息");
    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    if (null == authentication) {
      return Optional.empty();
    } else {
      try {
        UserDetail userDetail = (UserDetail) authentication.getPrincipal();
        return Optional.of(userDetail.getUser());
      } catch (Exception e) {
        this.logger.error("接收到了认证用户类型不正确,请在loadUserByUsername中返回UserDetail");
        throw e;
      }
    }
  }

  @Override
  public List<Long> getRolesByUsername(String username) {
    return this.getByUsername(username).getRoles().stream().map(role ->
      role.getId()
    ).collect(Collectors.toList());
  }

  @Override
  public void logout() {
    SecurityContextHolder.clearContext();
  }

  public static class UserDetail extends org.springframework.security.core.userdetails.User {
    private User user;

    public UserDetail(User user, Collection<? extends GrantedAuthority> authorities) {
      super(user.getUsername(), user.getPassword(), authorities);
      this.user = user;
    }

    public User getUser() {
      return user;
    }
  }
}
