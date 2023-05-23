package club.yunzhi.eas.security;

import club.yunzhi.eas.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * 注意：其不能够声明为@Component组件出现，否则将触发DaoAuthenticationProvider的构造函数
 * 从而直接注册DelegatingPasswordEncoder校验器
 */
public class myBCryptPasswordEncoder extends BCryptPasswordEncoder {

    @Autowired
    @Lazy
    private UserService userService;
    private final Logger logger = LoggerFactory.getLogger(this.getClass());


    public myBCryptPasswordEncoder() {
        super();
    }


    @Override
    public boolean matches(CharSequence rawPassword, String encodedPassword) {
        if (rawPassword == null) {
            throw new IllegalArgumentException("rawPassword cannot be null");
        }
        // 若不是微信用户 则进行默认的用户名和密码匹配
//        if (this.myMatches(rawPassword, encodedPassword)) {
//            return true;
//        }
        return super.matches(rawPassword, encodedPassword);
    }

}
