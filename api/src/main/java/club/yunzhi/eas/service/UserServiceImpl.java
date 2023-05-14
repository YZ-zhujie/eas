package club.yunzhi.eas.service;

import club.yunzhi.eas.config.Encoder;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.filter.TokenFilter;
import club.yunzhi.eas.repository.UserRepository;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import javax.servlet.http.HttpServletRequest;
import java.io.UnsupportedEncodingException;
import java.util.*;

@Service
public class UserServiceImpl implements UserService {

  /* auth-token与userId的映射 */
  private HashMap<String, Long> xAuthTokenUserIdHashMap = new HashMap<>();

  private final HttpServletRequest request;

  private UserRepository userRepository;

  public UserServiceImpl(UserRepository userRepository, HttpServletRequest request) {
    this.userRepository = userRepository;
    this.request = request;
  }
//
//  @Override
//  public User findById(Long id) {
//    return this.userRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("未找到相关实体"));
//  }
//
//  @Override
//  public User save(User student) {
//    return null;
//  }
//
  @Override
  public boolean login(String username, String password) {
    User user = this.userRepository.findByUsername(username);
    if (!this.validataPassword(user, password)) {
      // 认证不成功直接返回
      return false;
    }

    // 认证成功，进行auth-token与teacherId的绑定绑定
    this.xAuthTokenUserIdHashMap.put(this.request.getHeader("x-auth-token"), user.getId());
    return true;
  }
//  public User login() {
//    // 获取 basic Authorization
//    String authorization = request.getHeader("Authorization");
//    List<String> data = this.getData(authorization);
//    String Username = data.get(0);
//    String password = data.get(1);
//    // 通过Username 找到user验证密码
//    User user = this.userRepository.findByUsername(Username);
//    Boolean status = this.validataPassword(user, password);
//    if (status) {
//      // 用户和xAuthToken绑定
//      this.setAuthHashMap(user.getId());
//      return user;
//    } else {
//      return null;
//    }
//  }


  @Override
  public boolean isLogin(String XAuthToken) {
    // 获取xAuthToken映射的userId
    Long userId = this.xAuthTokenUserIdHashMap.get(XAuthToken);
    return userId != null;
  }

  @Override
  public User me() {
    String xAuthToken = request.getHeader(TokenFilter.TOKEN_KEY);
    Long userId = this.xAuthTokenUserIdHashMap.get(xAuthToken);

    if (userId == null) {
      // 未获取到userId，说明该x-auth-token未与用户进行绑定，返回null
      return null;
    }

    // 如获取到teacherId，则由数据库中获取teacher并返回
    Optional<User> teacherOptional = this.userRepository.findById(userId);
    return teacherOptional.get();

//    try {
//      return this.userRepository.findById(userId);
//    } catch (EntityNotFoundException e) {
//      return null;
//    }
  }

//  private void setAuthHashMap(Long id) {
//    this.xAuthTokenUserIdHashMap.put(request.getHeader(TokenFilter.TOKEN_KEY), id);
//  }

  private Boolean validataPassword(User user, String password) {
    if (user == null || user.getPassword() == null || password == null) {
      return false;
    }

    return user.getPassword().equals(password);
  }
//
//  private List<String> getData(String authorization) {
//    List<String> data = new ArrayList<>();
//    String message = (String) Arrays.stream(authorization.split(" ")).toArray()[1];
//    Object[] objects = Arrays.stream(this.base64Decode(message).split(":")).toArray();
//    data.add(objects[0].toString());
//    data.add(objects[1].toString());
//    return data;
//  }

//  public static String base64Decode(String str) {
//    Base64.Decoder decoder = Base64.getDecoder();
//    byte[] b = decoder.decode(str);
//    String s = null;
//    try {
//      s = new String(b, "UTF8");
//    } catch (UnsupportedEncodingException e) {
//      throw new RuntimeException(e);
//    }
//    return s;
//  }

}
